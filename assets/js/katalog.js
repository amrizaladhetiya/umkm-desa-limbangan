const defaultImage = "https://lh3.googleusercontent.com/aida-public/AB6AXuB_PMdpkRrRamEvVrElskMGLkuKOY472E7HLTMMVEBsoaqbOkIGHfEzQggishFmrE8K5c1NlzWcRXyfnTAcoPgbfYfn4SDGwV1K2Fpmsl1b-bf7jz5wVLE4gILrkWQuvkpNCGKDulj3YBmwlAyIKvX8PsJqeG5doueiyV78b4nPbrFfO2v4zg44XOEnhWfnp3IY-FQzeIa3sa927joQahyj03kvWqpoXBlUYghuUC5CokMnhjZ5E_qM";

function formatRupiah(harga) {
    if (!harga) return 'Rp 0';
    const cleanHarga = typeof harga === 'string' ? harga.replace(/\./g, '') : harga;
    if (isNaN(cleanHarga)) return harga; // fallback for old data
    return `Rp ${Number(cleanHarga).toLocaleString('id-ID')}`;
}

document.addEventListener('DOMContentLoaded', () => {
    // 1. Tambah Katalog Page Logic
    const formTambah = document.getElementById('form-tambah-katalog');
    if (formTambah) {
        const urlParams = new URLSearchParams(window.location.search);
        const editId = urlParams.get('id');
        let existingFotoUrl = null;

        const fileInput = document.getElementById('product-image');
        const previewContainer = document.getElementById('preview-container');
        let originalPreviewHTML = '';

        if (previewContainer) {
            originalPreviewHTML = previewContainer.innerHTML;
        }

        if (editId) {
            document.title = 'Edit Produk - KKN GIAT 16 Desa Limbangan Kab Kendal';
            const pageTitle = document.getElementById('page-title');
            if (pageTitle) pageTitle.innerText = 'Edit Produk UMKM';
            
            const submitBtn = formTambah.querySelector('button[type="submit"]');
            if (submitBtn) {
                submitBtn.innerHTML = '<span class="material-symbols-outlined" data-icon="save">save</span> Update Produk';
            }

            // Fetch data
            window.supabaseClient
                .from('katalog_umkm')
                .select('*')
                .eq('id', editId)
                .single()
                .then(({ data, error }) => {
                    if (data && !error) {
                        document.getElementById('product-name').value = data.nama_usaha || '';
                        document.getElementById('owner-name').value = data.pemilik || '';
                        document.getElementById('price').value = data.harga ? Number(data.harga).toLocaleString('id-ID') : '';
                        document.getElementById('dusun').value = data.dusun || '';
                        if (document.getElementById('alamat')) document.getElementById('alamat').value = data.alamat || '';
                        if (document.getElementById('nomor_telepon')) document.getElementById('nomor_telepon').value = data.nomor_telepon || '';
                        if (document.getElementById('deskripsi')) document.getElementById('deskripsi').value = data.deskripsi || '';
                        
                        if (data.foto_url && data.foto_url !== defaultImage) {
                            previewContainer.innerHTML = `<img src="${data.foto_url}" class="w-full h-full object-cover rounded-lg" alt="Preview"/>`;
                            previewContainer.classList.remove('p-6', 'border-2', 'border-dashed');
                            existingFotoUrl = data.foto_url;
                        }
                    }
                });
        }

        if (fileInput && previewContainer) {
            fileInput.addEventListener('change', (e) => {
                if (e.target.files && e.target.files[0]) {
                    const file = e.target.files[0];
                    const url = URL.createObjectURL(file);
                    previewContainer.innerHTML = `<img src="${url}" class="w-full h-full object-cover rounded-lg" alt="Preview"/>`;
                    previewContainer.classList.remove('p-6', 'border-2', 'border-dashed');
                } else {
                    previewContainer.innerHTML = originalPreviewHTML;
                    previewContainer.classList.add('p-6', 'border-2', 'border-dashed');
                }
            });
        }

        const priceInput = document.getElementById('price');
        if (priceInput) {
            priceInput.addEventListener('input', function(e) {
                let value = this.value.replace(/[^0-9]/g, '');
                if (value) {
                    value = Number(value).toLocaleString('id-ID');
                }
                this.value = value;
            });
        }

        formTambah.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const nama_produk = document.getElementById('product-name').value;
            const nama_pemilik = document.getElementById('owner-name').value;
            const harga = document.getElementById('price').value.replace(/\./g, '');
            const dusun = document.getElementById('dusun').value;
            const alamat = document.getElementById('alamat') ? document.getElementById('alamat').value : null;
            const nomor_telepon = document.getElementById('nomor_telepon') ? document.getElementById('nomor_telepon').value : null;
            const deskripsi = document.getElementById('deskripsi') ? document.getElementById('deskripsi').value : null;

            // Optional loading state
            const submitBtn = formTambah.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.innerHTML = 'Menyimpan...';
            submitBtn.disabled = true;

            try {
                const fileInput = document.getElementById('product-image');
                let fotoBase64 = existingFotoUrl || defaultImage;
                
                if (fileInput && fileInput.files && fileInput.files.length > 0) {
                    fotoBase64 = await compressImage(fileInput.files[0]);
                }

                const payload = { 
                    nama_usaha: nama_produk,
                    pemilik: nama_pemilik,
                    harga: harga,
                    dusun: dusun,
                    alamat: alamat,
                    nomor_telepon: nomor_telepon,
                    deskripsi: deskripsi,
                    foto_url: fotoBase64
                };
                
                console.log('Payload yang akan dikirim:', payload);

                let res;
                if (editId) {
                    res = await window.supabaseClient
                        .from('katalog_umkm')
                        .update(payload)
                        .eq('id', editId);
                } else {
                    res = await window.supabaseClient
                        .from('katalog_umkm')
                        .insert([ payload ]);
                }
                
                const { data, error } = res;

                if (error) {
                    console.error('Supabase Error:', error);
                    alert('Gagal menyimpan data: ' + error.message);
                } else {
                    alert('Data berhasil disimpan!');
                    window.location.href = 'admin_dashboard.html';
                }
            } catch (err) {
                console.error('Unexpected Error:', err);
                alert('Terjadi kesalahan yang tidak terduga: ' + err.message);
            } finally {
                submitBtn.innerHTML = originalBtnText;
                submitBtn.disabled = false;
            }
        });
    }

    // 2. Render di Beranda (index.html)
    const gridBeranda = document.getElementById('umkm-grid-index');
    if (gridBeranda) {
        fetchDataBeranda();
    }

    // 3. Render di Admin Dashboard
    const tableAdmin = document.getElementById('umkm-table-admin');
    if (tableAdmin) {
        fetchDataAdmin();
    }

    // 4. Render di Katalog Page
    const containerKatalog = document.getElementById('katalog-container');
    if (containerKatalog) {
        initKatalogPage();
    }
});

function animateValue(obj, start, end, duration) {
    if (!obj) return;
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        // ease-out effect
        const easeOut = 1 - Math.pow(1 - progress, 3);
        obj.innerHTML = Math.floor(easeOut * (end - start) + start);
        if (progress < 1) {
            window.requestAnimationFrame(step);
        } else {
            obj.innerHTML = end; // Ensure exact final number
        }
    };
    window.requestAnimationFrame(step);
}

async function fetchDataBeranda() {
    const gridBeranda = document.getElementById('umkm-grid-index');
    gridBeranda.innerHTML = '<p class="col-span-full text-center text-on-surface-variant">Memuat data UMKM...</p>';
    
    // Fetch all data to calculate total counts
    const { data, error } = await window.supabaseClient
        .from('katalog_umkm')
        .select('*');

    if (error) {
        gridBeranda.innerHTML = '<p class="col-span-full text-center text-error">Gagal memuat data: ' + error.message + '</p>';
        return;
    }

    // Update DOM for counts
    const btnCountUmkm = document.getElementById('btn-count-umkm');
    const countUmkm = document.getElementById('count-umkm');
    const countDusun = document.getElementById('count-dusun');

    const duration = 1000;
    const totalUmkm = data ? data.length : 0;

    if (btnCountUmkm) animateValue(btnCountUmkm, 0, totalUmkm, duration);
    if (countUmkm) animateValue(countUmkm, 0, totalUmkm, duration);
    
    if (countDusun && data) {
        const uniqueDusun = new Set(data.map(item => item.dusun).filter(Boolean));
        animateValue(countDusun, 0, uniqueDusun.size, duration);
    }

    if (!data || data.length === 0) {
        gridBeranda.innerHTML = '<p class="col-span-full text-center text-on-surface-variant">Belum ada data UMKM.</p>';
        return;
    }

    // Save data globally so modal can access it
    allKatalogData = data;

    function renderEtalase() {
        gridBeranda.style.opacity = '0';
        setTimeout(() => {
            const shuffled = shuffleArray([...allKatalogData]);
            const renderData = shuffled.slice(0, 4);
            gridBeranda.innerHTML = '';
            renderData.forEach(item => {
                const card = `
                <div onclick="bukaPreview('${item.id}')" class="cursor-pointer bg-warm-parchment rounded-xl border border-surface-variant overflow-hidden hover:shadow-lg transition-shadow group flex flex-col h-full">
                    <div class="relative h-48 w-full overflow-hidden">
                        <img alt="${item.nama_usaha}" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" src="${item.foto_url || defaultImage}"/>
                        <div class="absolute top-3 left-3 bg-heritage-maroon/90 backdrop-blur-sm text-white px-2 py-1 rounded-sm text-[10px] font-bold tracking-wider uppercase">${item.dusun}</div>
                    </div>
                    <div class="p-card-padding flex flex-col flex-grow">
                        <span class="text-label-caps font-label-caps text-on-surface-variant mb-1 uppercase">PEMILIK · ${item.pemilik}</span>
                        <h3 class="text-title-lg font-title-lg text-heritage-maroon mb-2">${item.nama_usaha}</h3>
                        ${item.alamat ? `<p class="text-body-sm font-body-sm text-on-surface-variant mb-1 flex items-start gap-1"><span class="material-symbols-outlined text-[14px] mt-0.5">location_on</span> <span class="line-clamp-2">${item.alamat}</span></p>` : ''}
                        ${item.nomor_telepon ? `<p class="text-body-sm font-body-sm text-on-surface-variant mb-4 flex items-center gap-1"><span class="material-symbols-outlined text-[14px]">call</span> ${item.nomor_telepon}</p>` : ''}
                        <div class="mt-auto pt-4 border-t border-surface-variant flex justify-between items-center">
                            <span class="text-body-sm font-body-sm font-bold text-on-surface truncate pr-2">${formatRupiah(item.harga)}</span>
                            <button class="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center text-heritage-maroon group-hover:bg-heritage-maroon group-hover:text-white transition-colors shrink-0">
                                <span class="material-symbols-outlined text-[18px]">arrow_outward</span>
                            </button>
                        </div>
                    </div>
                </div>
                `;
                gridBeranda.innerHTML += card;
            });
            gridBeranda.style.opacity = '1';
        }, 500);
    }

    renderEtalase();
    setInterval(renderEtalase, 5000);
}

function shuffleArray(array) {
    let currentIndex = array.length, randomIndex;
    while (currentIndex !== 0) {
        randomIndex = Math.floor(Math.random() * currentIndex);
        currentIndex--;
        [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
    }
    return array;
}

async function fetchDataAdmin() {
    const tableAdmin = document.getElementById('umkm-table-admin');
    tableAdmin.innerHTML = '<tr><td colspan="6" class="px-6 py-4 text-center text-on-surface-variant">Memuat data...</td></tr>';
    
    const { data, error } = await window.supabaseClient
        .from('katalog_umkm')
        .select('*')
        .order('id', { ascending: false });

    if (error) {
        tableAdmin.innerHTML = '<tr><td colspan="6" class="px-6 py-4 text-center text-error">Gagal memuat data: ' + error.message + '</td></tr>';
        return;
    }

    const countElement = document.getElementById('admin-umkm-count');
    if (countElement) {
        countElement.textContent = `Menampilkan ${data.length} dari ${data.length} UMKM`;
    }

    if (data.length === 0) {
        tableAdmin.innerHTML = '<tr><td colspan="6" class="px-6 py-4 text-center text-on-surface-variant">Belum ada data UMKM.</td></tr>';
        return;
    }

    tableAdmin.innerHTML = '';
    data.forEach(item => {
        const row = `
        <tr class="block md:table-row bg-white md:bg-transparent rounded-xl md:rounded-none shadow-sm md:shadow-none border border-outline-variant md:border-none md:border-b md:border-outline-variant/50 mb-4 md:mb-0 p-4 md:p-0 hover:bg-surface-variant/30 transition-colors group">
            <td class="flex justify-between items-center py-3 md:table-cell md:px-6 md:py-4 border-b border-outline-variant/30 md:border-none">
                <span class="md:hidden font-semibold text-label-caps text-on-surface-variant">Foto Produk</span>
                <div class="w-16 h-16 rounded bg-surface-variant overflow-hidden border border-outline-variant/50 shrink-0">
                    <img alt="${item.nama_usaha}" class="w-full h-full object-cover" src="${item.foto_url || defaultImage}"/>
                </div>
            </td>
            <td class="flex justify-between items-center py-3 md:table-cell md:px-6 md:py-4 border-b border-outline-variant/30 md:border-none">
                <span class="md:hidden font-semibold text-label-caps text-on-surface-variant">Nama Usaha</span>
                <p class="font-title-lg text-title-lg text-primary text-right md:text-left">${item.nama_usaha}</p>
            </td>
            <td class="hidden md:table-cell px-6 py-4 text-on-surface">${item.pemilik}</td>
            <td class="hidden md:table-cell px-6 py-4 text-on-surface">
                <span class="inline-flex items-center px-2.5 py-0.5 rounded-sm bg-secondary-container/50 text-on-secondary-container text-[11px] font-bold uppercase tracking-wide">${item.dusun}</span>
            </td>
            <td class="flex justify-between items-center py-3 md:table-cell md:px-6 md:py-4 border-b border-outline-variant/30 md:border-none">
                <span class="md:hidden font-semibold text-label-caps text-on-surface-variant">Harga Mulai</span>
                <span class="text-primary font-semibold text-right md:text-left">${formatRupiah(item.harga)}</span>
            </td>
            <td class="flex justify-end gap-2 pt-4 pb-1 md:table-cell md:px-6 md:py-4 md:text-right md:sticky md:right-0 md:bg-surface-container-lowest md:z-10 group-hover:bg-surface-variant/30 transition-colors">
                <div class="flex justify-end gap-2 opacity-100 visible w-full md:w-auto">
                    <a href="tambah_katalog.html?id=${item.id}" class="p-2 flex-1 md:flex-none flex justify-center text-on-surface-variant bg-surface-container md:bg-transparent border border-outline-variant/50 md:border-transparent hover:text-heritage-maroon hover:bg-surface-container-high rounded-lg transition-colors" title="Edit">
                        <span class="material-symbols-outlined text-[20px]" data-icon="edit">edit</span>
                    </a>
                    <button onclick="hapusUMKM('${item.id}')" class="p-2 flex-1 md:flex-none flex justify-center text-error bg-error-container/20 md:bg-transparent md:text-on-surface-variant border border-error/20 md:border-transparent hover:text-error hover:bg-error-container rounded-lg transition-colors" title="Hapus">
                        <span class="material-symbols-outlined text-[20px]" data-icon="delete">delete</span>
                    </button>
                </div>
            </td>
        </tr>
        `;
        tableAdmin.innerHTML += row;
    });
}

window.hapusUMKM = async function(id) {
    if (confirm('Apakah Anda yakin ingin menghapus data ini?')) {
        const { error } = await window.supabaseClient
            .from('katalog_umkm')
            .delete()
            .eq('id', id);

        if (error) {
            alert('Gagal menghapus data: ' + error.message);
        } else {
            alert('Data berhasil dihapus');
            fetchDataAdmin(); // Refresh the table
        }
    }
}

function compressImage(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = (event) => {
            const img = new Image();
            img.src = event.target.result;
            img.onload = () => {
                const MAX_WIDTH = 800;
                let width = img.width;
                let height = img.height;

                if (width > MAX_WIDTH) {
                    height = Math.round((height * MAX_WIDTH) / width);
                    width = MAX_WIDTH;
                }

                const canvas = document.createElement('canvas');
                canvas.width = width;
                canvas.height = height;

                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);

                // Kompresi ke format webp dengan quality 0.6
                const dataUrl = canvas.toDataURL('image/webp', 0.6);
                resolve(dataUrl);
            };
            img.onerror = (err) => reject(err);
        };
        reader.onerror = (err) => reject(err);
    });
}

let allKatalogData = [];
let currentSearchQuery = '';

async function fetchDataKatalog(filterDusun) {
    const containerKatalog = document.getElementById('katalog-container');
    containerKatalog.innerHTML = '<p class="col-span-full text-center text-on-surface-variant">Memuat data UMKM...</p>';
    
    let query = window.supabaseClient.from('katalog_umkm').select('*').order('id', { ascending: false });
    
    if (filterDusun && filterDusun !== 'semua') {
        query = query.ilike('dusun', `%${filterDusun}%`);
    }

    const { data, error } = await query;

    if (error) {
        containerKatalog.innerHTML = '<p class="col-span-full text-center text-error">Gagal memuat data: ' + error.message + '</p>';
        return;
    }

    allKatalogData = data;
    renderKatalogData();
}

function renderKatalogData() {
    const containerKatalog = document.getElementById('katalog-container');
    
    let filteredData = allKatalogData;
    if (currentSearchQuery) {
        const query = currentSearchQuery.toLowerCase();
        filteredData = allKatalogData.filter(item => {
            const namaUsaha = item.nama_usaha ? item.nama_usaha.toLowerCase() : '';
            const pemilik = item.pemilik ? item.pemilik.toLowerCase() : '';
            return namaUsaha.includes(query) || pemilik.includes(query);
        });
    }

    if (filteredData.length === 0) {
        containerKatalog.innerHTML = '<p class="col-span-full text-center text-on-surface-variant">Belum ada data UMKM yang cocok dengan pencarian ini.</p>';
        return;
    }

    containerKatalog.innerHTML = '';
    filteredData.forEach((item, index) => {
        const card = `
        <a class="group flex flex-col bg-warm-parchment border border-outline-variant rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer" onclick="bukaPreview('${item.id}'); event.preventDefault();" href="#">
            <div class="relative aspect-[4/3] w-full overflow-hidden bg-surface-container">
                <div class="absolute top-2 left-2 bg-black/60 text-white px-2 py-1 rounded-sm font-label-caps text-label-caps z-10 flex gap-2">
                    <span>${index + 1}</span>
                    <span class="opacity-50">|</span>
                    <span class="uppercase">${item.dusun}</span>
                </div>
                <img class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="${item.nama_usaha}" src="${item.foto_url || defaultImage}"/>
            </div>
            <div class="p-card-padding flex flex-col flex-grow">
                <span class="font-label-caps text-label-caps text-on-surface-variant mb-1 uppercase">Pemilik · ${item.pemilik}</span>
                <h3 class="font-title-lg text-title-lg text-primary mb-2 group-hover:text-heritage-maroon transition-colors">${item.nama_usaha}</h3>
                ${item.alamat ? `<p class="text-body-sm font-body-sm text-on-surface-variant mb-1 flex items-start gap-1"><span class="material-symbols-outlined text-[14px] mt-0.5">location_on</span> <span class="line-clamp-2">${item.alamat}</span></p>` : ''}
                ${item.nomor_telepon ? `<p class="text-body-sm font-body-sm text-on-surface-variant mb-4 flex items-center gap-1"><span class="material-symbols-outlined text-[14px]">call</span> ${item.nomor_telepon}</p>` : ''}
                <div class="mt-auto pt-4 border-t border-outline-variant/50 flex justify-between items-end">
                    <div>
                        <span class="block font-label-caps text-label-caps text-on-surface-variant mb-1">Mulai Dari</span>
                        <span class="font-body-sm text-body-sm font-semibold text-secondary">${formatRupiah(item.harga)}</span>
                    </div>
                    <div class="w-8 h-8 rounded-full bg-surface-variant flex items-center justify-center group-hover:bg-heritage-maroon group-hover:text-white transition-colors">
                        <span class="material-symbols-outlined text-sm">arrow_forward</span>
                    </div>
                </div>
            </div>
        </a>
        `;
        containerKatalog.innerHTML += card;
    });
}

function setupFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    filterButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            // Reset state
            filterButtons.forEach(b => {
                b.classList.remove('bg-heritage-maroon', 'text-white');
                b.classList.add('bg-white', 'border-outline-variant', 'text-on-surface-variant');
            });
            // Set active
            const clickedBtn = e.currentTarget;
            clickedBtn.classList.remove('bg-white', 'border-outline-variant', 'text-on-surface-variant');
            clickedBtn.classList.add('bg-heritage-maroon', 'text-white');
            
            const filterValue = clickedBtn.getAttribute('data-filter');
            fetchDataKatalog(filterValue);
        });
    });
}

async function initKatalogPage() {
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            currentSearchQuery = e.target.value;
            renderKatalogData();
        });
    }
    const { data, error } = await window.supabaseClient.from('katalog_umkm').select('dusun');
    if (data && !error) {
        const uniqueDusun = new Set(data.map(item => item.dusun).filter(Boolean));
        const container = document.getElementById('filter-dusun-container');
        if (container) {
            uniqueDusun.forEach(dusun => {
                const btn = document.createElement('button');
                btn.className = "filter-btn px-3 py-1 bg-white border border-outline-variant text-on-surface-variant hover:border-heritage-maroon hover:text-heritage-maroon rounded-sm font-label-caps text-label-caps transition-colors";
                btn.setAttribute('data-filter', dusun.toLowerCase());
                btn.innerText = dusun;
                container.appendChild(btn);
            });
        }
    }
    fetchDataKatalog('semua');
    setupFilters();
}

// Modal Logic
window.bukaPreview = function(id) {
    const item = allKatalogData.find(d => d.id == id);
    if (!item) return;

    document.getElementById('preview-foto').src = item.foto_url || defaultImage;
    document.getElementById('preview-nama').textContent = item.nama_usaha || '-';
    document.getElementById('preview-pemilik').textContent = 'PEMILIK · ' + (item.pemilik || '-');
    document.getElementById('preview-harga').textContent = formatRupiah(item.harga);
    document.getElementById('preview-dusun').textContent = item.dusun || '-';
    
    document.getElementById('preview-alamat').textContent = item.alamat || '-';
    document.getElementById('preview-nomor').textContent = item.nomor_telepon || '-';
    
    const deskripsiElem = document.getElementById('preview-deskripsi');
    if (item.deskripsi && item.deskripsi.trim() !== '') {
        deskripsiElem.textContent = item.deskripsi;
        deskripsiElem.classList.remove('italic', 'opacity-70');
    } else {
        deskripsiElem.textContent = 'Deskripsi belum tersedia';
        deskripsiElem.classList.add('italic', 'opacity-70');
    }

    const modal = document.getElementById('preview-modal');
    modal.classList.remove('hidden');
    // Prevent scrolling on body
    document.body.style.overflow = 'hidden';
}

window.tutupPreview = function() {
    const modal = document.getElementById('preview-modal');
    modal.classList.add('hidden');
    // Restore scrolling
    document.body.style.overflow = '';
}
