let dataBarang = [];

function simpanData() {
    const nama = document.getElementById("nama").value;
    const harga = document.getElementById("harga").value;
    const indexEdit = document.getElementById("indexEdit").value;

    if (nama === "" || harga === "") {
        alert("Data tidak boleh kosong!");
        return;
    }

    if (indexEdit === "") {
        // CREATE
        dataBarang.push({ nama, harga });
    } else {
        // UPDATE
        dataBarang[indexEdit] = { nama, harga };
        document.getElementById("indexEdit").value = "";
    }

    document.getElementById("nama").value = "";
    document.getElementById("harga").value = "";

    tampilkanData();
}

function tampilkanData() {
    const list = document.getElementById("dataList");
    list.innerHTML = "";

    dataBarang.forEach((item, index) => {
        list.innerHTML += `
            <tr>
                <td>${index + 1}</td>
                <td>${item.nama}</td>
                <td>Rp ${item.harga}</td>
                <td>
                    <span class="edit" onclick="editData(${index})">Edit</span> |
                    <span class="hapus" onclick="hapusData(${index})">Hapus</span>
                </td>
            </tr>
        `;
    });
}

function editData(index) {
    document.getElementById("nama").value = dataBarang[index].nama;
    document.getElementById("harga").value = dataBarang[index].harga;
    document.getElementById("indexEdit").value = index;
}

function hapusData(index) {
    dataBarang.splice(index, 1);
    tampilkanData();
}