        //  Kode di dalamnya baru akan dijalankan setelah seluruh halaman web selesai dimuat.
        document.addEventListener('DOMContentLoaded', function() {
            
            //  Digunakan untuk mengambil elemen HTML (layar kalkulator, gambar status, dan semua tombol kalkulator).
            const display = document.getElementById('display');
            const statusImage = document.getElementById('statusImage');
            const buttons = document.querySelectorAll('.btn-calc');

            //  Menyimpan URL gambar yang akan ditampilkan sesuai kondisi (normal, sukses, atau error). 
            const imgNormal = 'https://placehold.co/400x100/374151/E5E7EB?text=Kalkulator';
            const imgSuccess = 'https://placehold.co/400x100/16A34A/FFFFFF?text=Sukses!';
            const imgError = 'https://placehold.co/400x100/DC2626/FFFFFF?text=Error!';

            /**
              Berfungsi mengubah gambar status kalkulator sesuai kondisi (success, error, atau normal).
             */
            function changeImage(state) {
                if (state === 'success') {
                    statusImage.src = imgSuccess;
                    statusImage.alt = "Perhitungan Sukses";
                } else if (state === 'error') {
                    statusImage.src = imgError;
                    statusImage.alt = "Error Perhitungan";
                } else {
                    //  Jika bukan 'success' maupun 'error', maka: statusImage.src = imgNormal; → menampilkan gambar normal (awal). statusImage.alt = "Status Kalkulator"; → teks alternatif default. Artinya, kalkulator berada dalam kondisi normal.
                    statusImage.src = imgNormal;
                    statusImage.alt = "Status Kalkulator";
                }
            }

            /**
              Untuk menghapus semua isi tampilan kalkulator dan mengembalikan gambar ke normal. 
             */
            function clearDisplay() {
                display.value = '';
                changeImage('normal'); // Memanggil function untuk merubah gambar
            }

            /**
              Untuk menghapus satu karakter terakhir dari input di display.
             */
            function deleteLastChar() {
                display.value = display.value.slice(0, -1);
            }

            /**
              Menambahkan angka atau simbol ke layar kalkulator saat tombol ditekan.
             */
            function appendToDisplay(value) {
                display.value += value;
            }

            /**
              Fungsi ini digunakan untuk menghitung hasil perhitungan dari input yang ada di layar kalkulator (display). 
             */
            function calculateResult() {
                //  Jika kosong gambar status diganti ke “error” dengan changeImage('error'). Menampilkan tulisan “Kosong!” di layar.
                if (display.value === '') {
                    changeImage('error');
                    display.value = 'Kosong!';
                    //  artinya menghapus tampilan setelah 1,5 detik. return; menghentikan proses agar tidak lanjut ke perhitungan.
                    setTimeout(clearDisplay, 1500);
                    return;
                }

                try {
                    //  Bagian ini digunakan untuk mencoba menjalankan perhitungan, dan menangkap error jika ada kesalahan (misalnya rumus salah). 
                    let result = eval(display.value
                        .replace(/%/g, '/100') //  eval() mengeksekusi string matematika menjadi hasil nyata (misalnya '2+3' → 5). .replace(/%/g, '/100') mengganti tanda persen (%) menjadi pembagian 100, agar bisa dihitung dengan benar.
                    ); 
                    
                    //  Mengecek apakah hasil perhitungan adalah angka valid (bukan tak hingga atau error).
                    if (isFinite(result)) {
                        display.value = result;
                        changeImage('success'); //  Jika valid → tampilkan hasil di layar dan ubah gambar jadi “success”. 
                    } else {
                        throw new Error("Hasil tidak valid");
                    }

                } catch (error) {
                    console.error("Error kalkulasi:", error);
                    display.value = 'Error';
                    changeImage('error'); //  Mengubah gambar ke “error”.
                    setTimeout(clearDisplay, 1500);
                }
            }


            //  Memberi event click ke setiap tombol kalkulator agar menjalankan fungsi yang sesuai (clear, delete, =, atau menambah angka/simbol).
            buttons.forEach(button => {
                button.addEventListener('click', () => {
                    const value = button.getAttribute('data-value');

                    //  Digunakan untuk menentukan tindakan berdasarkan tombol yang ditekan.
                    switch(value) {
                        case 'C':
                            //  untuk menghapus seluruh tampilan kalkulator. 
                            clearDisplay();
                            break;
                        case 'DEL':
                            //  untuk menghapus satu karakter terakhir di layar.
                            deleteLastChar();
                            break;
                        case '=':
                            //  untuk menghitung hasil perhitungan.
                            calculateResult();
                            break;
                        default:
                            //  Jika gambar status sedang “sukses” atau “error”, maka layar dibersihkan lebih dulu dengan clearDisplay(). 
                            if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                                clearDisplay();
                            }
                            appendToDisplay(value);
                            break;
                    }
                });
            });

            //  Memungkinkan pengguna mengetik langsung di keyboard (angka, operator, Enter, Backspace, dan Escape) untuk mengoperasikan kalkulator.
            document.addEventListener('keydown', (e) => {
                const key = e.key;

                if (key >= '0' && key <= '9' || key === '.' || key === '+' || key === '-' || key === '*' || key === '/' || key === '%') {
                    if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                        clearDisplay();
                    }
                    appendToDisplay(key);
                    e.preventDefault();
                } else if (key === 'Enter' || key === '=') {
                    calculateResult();
                    e.preventDefault();
                } else if (key === 'Backspace') {
                    deleteLastChar();
                    e.preventDefault();
                } else if (key === 'Escape' || key.toLowerCase() === 'c') {
                    clearDisplay();
                    e.preventDefault();
                }
            });

        });