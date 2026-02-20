// 1. Tangkap elemen yang mau diubah dan tombolnya
const btnFetch = document.getElementById('btn-fetch')
const userName = document.getElementById('user-name')
const userEmail = document.getElementById('user-email')

// 2. Fungsi Fetch Sederhana
async function panggilUser() {
  try {
    // Kasih indikator loading sederhana
    userName.innerText = 'Mencari...'
    userEmail.innerText = 'Mencari...'

    // A. Request data (Cuma ambil 1 user aja biar gampang)
    const response = await fetch('https://jsonplaceholder.typicode.com/users/1')

    // B. Cek error
    if (!response.ok) {
      throw new Error(`Server bermasalah! Status: ${response.status}`)
    }

    // C. Ubah ke JSON
    const data = await response.json()

    // 3. Masukkan data ke HTML (DOM Manipulation super simpel)
    userName.innerText = data.name
    userEmail.innerText = data.email
  } catch (error) {
    // Tangani kalau error
    userName.innerText = 'Waduh, Error!'
    userEmail.innerText = error.message
  }
}

// 4. Jalankan fungsi saat tombol diklik
btnFetch.addEventListener('click', panggilUser)
