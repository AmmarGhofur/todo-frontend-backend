# Issue: Migrasi dari MongoDB ke MySQL & Penyesuaian Spesifikasi Tugas 9

## Latar Belakang
Setelah dilakukan pengecekan, proyek API Todo saat ini belum memenuhi spesifikasi **Tugas 9: API Todo dengan MySQL + TypeORM**. Proyek ini dibuat menggunakan stack MongoDB (Mongoose), sedangkan tugas mensyaratkan MySQL dan TypeORM. Selain itu, ada beberapa detail validasi dan route yang masih belum sesuai.

Berikut adalah detail temuan:
- **Database & ORM:** Masih menggunakan MongoDB dan `@nestjs/mongoose`. Seharusnya MySQL (XAMPP) dan TypeORM (`@nestjs/typeorm`, `mysql2`).
- **Entity:** Menggunakan dekorator Mongoose (`@Schema`, `@Prop`). Seharusnya TypeORM Entity (`@Entity`, `@PrimaryGeneratedColumn`, `@Column`, `@CreateDateColumn`, dll).
- **Validasi DTO (Class Validator):**
  - `title`: Saat ini `@MinLength(3)`, tugas meminta `@MaxLength(100)`.
  - `description`: Saat ini `@IsNotEmpty()`, tugas meminta `@IsOptional()`.
  - `priority`: Saat ini `@IsEnum()`, tugas meminta `@IsIn(['low', 'medium', 'high'])`.
- **Route Prefix:** Saat ini `/todos`. Tugas meminta `/api/v1/todos`.
- **Query Filter:** Belum ada implementasi filter `?completed=true` pada endpoint `GET`.
- **Repository Pattern:** Saat ini menggunakan Mongoose Model. Tugas meminta TypeORM Repository.

---

## Rencana Implementasi (Step-by-Step Guide)
Instruksi ini ditujukan untuk programmer atau AI yang akan melakukan refactoring agar kode sesuai dengan spesifikasi tugas. Harap kerjakan secara berurutan.

### Tahap 1: Manajemen Dependencies
1. **Hapus package MongoDB/Mongoose:**
   Jalankan perintah di terminal: `npm uninstall @nestjs/mongoose mongoose`
2. **Install package TypeORM dan MySQL:**
   Jalankan perintah di terminal: `npm install @nestjs/typeorm typeorm mysql2`

### Tahap 2: Konfigurasi Environment & App Module
1. **Update file `.env`:**
   Ubah variabel environment menjadi koneksi MySQL (sesuaikan dengan setup XAMPP lokal, biasanya user `root` tanpa password).
   ```env
   DB_HOST=localhost
   DB_PORT=3306
   DB_USER=root
   DB_PASS=
   DB_NAME=todo_db
   PORT=3000
   ```
2. **Buat Database di MySQL (XAMPP):**
   Pastikan MySQL di XAMPP berjalan dan buat database baru bernama `todo_db` (bisa melalui phpMyAdmin).
3. **Update `src/app.module.ts`:**
   Hapus impor `MongooseModule` dan konfigurasi environment lama. Ganti dengan `TypeOrmModule.forRootAsync()` (atau `.forRoot()`) dan sambungkan ke MySQL menggunakan variabel `.env` di atas. Aktifkan opsi `autoLoadEntities: true` dan `synchronize: true`.

### Tahap 3: Refactoring Entity dan DTO
1. **Ubah file Schema menjadi Entity:**
   - Ubah letak/nama file `src/modules/todo/schemas/todo.schema.ts` menjadi `src/modules/todo/entities/todo.entity.ts` (jika menggunakan folder entities).
   - Implementasikan Class `Todo` menggunakan TypeORM Entity:
     - `id: number` dengan `@PrimaryGeneratedColumn()`
     - `title: string` dengan `@Column({ length: 100 })`
     - `description: string` dengan `@Column({ type: 'text', nullable: true })`
     - `completed: boolean` dengan `@Column({ default: false })`
     - `priority: string` dengan `@Column({ type: 'enum', enum: ['low', 'medium', 'high'], default: 'low' })`
     - `dueDate: string` dengan `@Column({ type: 'date', nullable: true })`
     - `createdAt: Date` dengan `@CreateDateColumn()`
     - `updatedAt: Date` dengan `@UpdateDateColumn()`
2. **Update DTO (`create-todo.dto.ts` & `update-todo.dto.ts`):**
   - Hapus import `Priority` dari Mongoose.
   - `title`: Pastikan memiliki `@IsString()`, `@IsNotEmpty()`, dan `@MaxLength(100)`.
   - `description`: Pastikan memiliki `@IsString()` dan `@IsOptional()`.
   - `priority`: Gunakan `@IsIn(['low', 'medium', 'high'])`.
   - `dueDate`: Gunakan `@IsDateString()` dan `@IsOptional()`.

### Tahap 4: Refactoring Module, Controller, dan Service
1. **Update `todo.module.ts`:**
   Ganti impor Mongoose dengan `TypeOrmModule.forFeature([Todo])`.
2. **Update `todo.controller.ts`:**
   - Ubah dekorator Route dari `@Controller('todos')` menjadi `@Controller('api/v1/todos')`.
   - Tambahkan dekorator `@Query('completed') completed?: string` pada parameter method `findAll()` untuk menangkap query.
   - Teruskan argumen `completed` tersebut ke dalam pemanggilan `this.todoService.findAll(completed)`.
3. **Update `todo.service.ts`:**
   - Ubah injeksi `@InjectModel()` menjadi `@InjectRepository(Todo)`.
   - Tipe data Repository menjadi `Repository<Todo>`.
   - Sesuaikan logika semua operasi CRUD (`save`, `find`, `findOne`, `update`, `delete`) ke standar TypeORM.
   - Khusus pada `findAll(completed?: string)`, buat percabangan atau konfigurasi `where` option. Jika query bernilai `'true'`, cari data yang completed-nya `true`, dst. Ingat untuk mengubah tipe data query string menjadi tipe boolean yang akan digunakan di database.

### Tahap 5: Testing & Validasi
- Jalankan ulang server NestJS (`npm run start:dev`). Pastikan tidak ada pesan error saat kompilasi.
- Buka Postman dan pastikan semua CRUD dapat berjalan di `localhost:3000/api/v1/todos`.
- Uji filtering khusus `GET /api/v1/todos?completed=true`.
- Kirim POST request dengan data invalid (contoh `priority: 'sangat penting'`) untuk memverifikasi ValidationPipe membalas dengan status 400 Bad Request.
