export const id = {
  dashboard: {
    title: "Dashboard",
    welcome: "Selamat datang, {{name}} — Department: {{department}}",
    requestsTitle: "Requests ({{count}})",
    scope: "Ruang lingkup department",
    empty: "Belum ada request di department kamu.",
  },
  navbar: {
    language: "Bahasa",
    logout: "Keluar",
    createRequest: "+ Buat Request",
    teamsIn: "Tim di {{department}}",
    otherDeptLocked: "Tidak bisa akses department lain",
  },
  requestForm: {
    title: "Buat Request",
    subtitle: "Hanya antar tim dalam department yang sama.",
    fromTeam: "Dari Tim",
    toTeam: "Ke Tim",
    reqTitle: "Judul",
    description: "Deskripsi",
    cancel: "Batal",
    submit: "Kirim",
    sameTeamError: "Dari Tim dan Ke Tim harus berbeda.",
  },

} as const;
