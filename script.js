// TODO 1: Tangkap elemen HTML yang dibutuhkan menggunakan document.getElementById
const btnFetch = // ...
const userName = // ...
const userEmail = // ...

// TODO 2: Buat fungsi Fetch Sederhana
// Ingat: fungsi ini harus berjalan di latar belakang (asynchronous)
async function panggilUser() {
  try {
    // (Opsional) Kasih indikator loading sederhana saat tombol diklik
    

    // TODO A: Lakukan HTTP Request menggunakan fetch() ke: 
    // https://jsonplaceholder.typicode.com/users/1
    // Ingat keyword sakti: 'await'
    

    // TODO B: Cek error manual! (Penting: fetch tidak otomatis masuk catch kalau 404/500)
    // if (!response.ok) { ... }
    

    // TODO C: Ubah response mentah menjadi data JSON
    

    // TODO 3: Masukkan data ke HTML (DOM Manipulation super simpel)
    // userName.innerText = ...
    // userEmail.innerText = ...
    
  } catch (error) {
    // TODO: Tangani kalau error (misal internet putus atau API salah)
    // userName.innerText = 'Waduh, Error!'
    // userEmail.innerText = error.message
    
  }
}

// TODO 4: Jalankan fungsi panggilUser saat tombol diklik
// btnFetch.addEventListener(...)