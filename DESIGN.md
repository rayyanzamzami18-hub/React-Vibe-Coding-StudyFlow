# StudyFlow – Study Planner

## 1. Project Overview

**Nama Aplikasi:** StudyFlow – Study Planner

**Deskripsi:**
StudyFlow adalah aplikasi pengelola tugas belajar yang membantu siswa dan santri mengatur tugas, menentukan prioritas, memantau deadline, dan melihat perkembangan belajar.

## 2. Problem & Target Users

**Masalah:**
Siswa dan santri sering kesulitan mengatur banyak tugas, mengingat deadline, dan menentukan tugas yang harus dikerjakan terlebih dahulu.

**Target Users:**
- Siswa sekolah.
- Santri boarding school.

## 3. Main Features

1. Dashboard untuk melihat ringkasan tugas.
2. Menambahkan tugas baru.
3. Melihat detail tugas.
4. Mengedit informasi tugas.
5. Menghapus tugas.
6. Mencari tugas berdasarkan judul.
7. Memfilter tugas berdasarkan kategori dan status.
8. Menyimpan data menggunakan localStorage.
9. Menampilkan grafik perkembangan tugas.
10. Priority Task untuk menandai tugas penting.

## 4. Unique Feature

**Priority Task**

Pengguna dapat menandai tugas penting menggunakan fitur prioritas agar lebih mudah mengetahui tugas yang harus diperhatikan terlebih dahulu.

## 5. Application Routes

| Route | Halaman | Fungsi |
|---|---|---|
| `/` | Dashboard | Ringkasan dan grafik |
| `/explore` | Explore | Daftar, pencarian, filter |
| `/explore/:id` | Task Detail | Detail tugas |
| `/manage` | Manage | CRUD tugas |
| `/about` | About | Informasi aplikasi |
| `*` | Not Found | Halaman tidak ditemukan |

## 6. Data Model

Setiap tugas memiliki data:

```js
{
  id: "task-001",
  title: "Mengerjakan Tugas React",
  description: "Membuat aplikasi Study Planner",
  category: "Programming",
  subject: "IT",
  deadline: "2026-12-15",
  status: "Pending",
  priority: true,
  createdAt: "2026-12-10"
}
```

## 7. Data Storage

**localStorage Key:** `studyflow_tasks`

Semua data tugas utama disimpan di browser menggunakan localStorage.

## 8. Public API

**API:** JSONPlaceholder Todos

**Endpoint:** `https://jsonplaceholder.typicode.com/todos?_limit=5`

API digunakan untuk menampilkan contoh inspirasi aktivitas di dashboard.

CRUD utama tetap menggunakan data lokal agar aplikasi tetap berfungsi ketika API gagal.

## 9. Main Components

- Navbar
- StatCard
- TaskCard
- TaskForm
- SearchBar
- FilterBar
- PriorityBadge
- TaskChart

## 10. Design & UI

**Design Style:** Modern, Minimalist, Elegant.

**Color Palette:**
- Background: Dark Navy
- Primary: Purple / Violet
- Secondary: White
- Text: White and Gray

**Responsive Design:**
- Desktop: Sidebar navigation.
- Mobile: Responsive navigation.

## 11. Definition of Done

Project dianggap selesai jika:

- Semua halaman dan routing berjalan.
- CRUD tugas berfungsi.
- Search dan filter berfungsi.
- Data tersimpan setelah browser di-refresh.
- API memiliki loading, success, dan error state.
- Grafik dashboard menampilkan data tugas.
- Priority Task berfungsi.
- Tampilan responsif.
- Tidak ada error penting di console.
- Project berhasil di-deploy.