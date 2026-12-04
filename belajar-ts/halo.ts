interface Pengguna {
  nama: string;
  umur: number;
  aktif?: boolean;
}

function sapaPengguna(user: Pengguna): string {
  const status = user.aktif ? "aktif" : "nonaktif";
  return `Halo ${user.nama} (${user.umur} th) - status: ${status}`;
}

const data: Pengguna = {
  nama: "Zack",
  umur: 21,
  aktif: true,
};

console.log(sapaPengguna(data));
