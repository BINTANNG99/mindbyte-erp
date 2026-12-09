/* MINDBYTE Order System: Indonesian screen text.
   The app's code and data stay in English; this layer swaps the words shown on screen for Indonesian, after each render.
   Left exactly as they are: customer documents (#nota), WhatsApp message previews, text the user types (inputs, textareas),
   exports (CSV, Excel, PDF, PNG) and every value saved to the database.
   A string with no translation here is simply shown in English, so a missing entry never breaks anything. */
"use strict";
(() => {
const T = {
  /* navigation */
  "Dashboard": "Beranda", "Home": "Beranda", "Search": "Cari", "Install App": "Pasang Aplikasi", "Sync problem": "Gagal sinkron", "New Order": "Order Baru",
  "Sales": "Penjualan", "Pipeline": "Papan Status", "Orders": "Order", "Calendar": "Kalender", "Customers": "Pelanggan", "Operations": "Operasional",
  "Workers": "Pekerja", "Pricing": "Harga", "Price List": "Daftar Harga", "Price Estimate": "Estimasi Harga", "Finance": "Keuangan",
  "Receivables": "Piutang", "Cash Book": "Buku Kas", "Expenses": "Pengeluaran", "Profit & Loss": "Laba Rugi", "Monthly Report": "Laporan Bulanan",
  "Insights": "Statistik", "System": "Sistem", "AI Assistant": "Asisten AI", "Activity Log": "Riwayat Aktivitas", "Settings": "Pengaturan",
  "New": "Baru", "More": "Lainnya", "Search (Ctrl+K)": "Cari (Ctrl+K)", "Install as an app on this device": "Pasang sebagai aplikasi di perangkat ini",
  "Switch theme": "Ganti tema terang/gelap", "Menu": "Menu", "Back": "Kembali",
  "Sales · Orders": "Penjualan · Order", "Sales · Customers": "Penjualan · Pelanggan", "Pricing · Price List": "Harga · Daftar Harga",

  /* order status */
  "Awaiting Down Payment": "Menunggu DP", "Awaiting down payment": "Menunggu DP", "Awaiting DP": "Menunggu DP",
  "In Progress": "Dikerjakan", "In progress": "Dikerjakan",
  "Awaiting Final Payment": "Menunggu Pelunasan", "Awaiting final payment": "Menunggu pelunasan", "Awaiting Final": "Menunggu Pelunasan",
  "Paid, Revision Period": "Lunas, Masa Revisi", "Revision Period": "Masa Revisi", "Revision period": "Masa revisi",
  "Completed": "Selesai", "Cancelled": "Batal", "In Revision": "Sedang Revisi", "In revision": "Sedang revisi",
  "Awaiting Payment": "Menunggu Pembayaran", "Ready to close": "Siap ditutup",
  "Confirm Down Payment Received": "Konfirmasi DP Diterima", "Issue Final Payment Invoice": "Kirim Invoice Pelunasan",
  "Confirm Final Payment Received": "Konfirmasi Pelunasan Diterima", "Close Order": "Tutup Order",
  "Deliver Files & Issue Receipt": "Kirim File & Kuitansi", "Confirm Full Payment Received": "Konfirmasi Pembayaran Penuh Diterima",

  /* dashboard */
  "Active Orders": "Order Aktif", "Active orders": "Order aktif", "Unpaid": "Belum Dibayar", "Overdue": "Lewat Tenggat", "past the due date": "lewat tenggat",
  "Needs Attention": "Perlu Ditindaklanjuti", "No backup downloaded yet": "Belum pernah unduh cadangan",
  "Your data lives only on this device until you download a backup.": "Data hanya tersimpan di perangkat ini sampai Anda mengunduh cadangan.",
  "by due date": "urut tenggat", "Cash Received, Last 12 Months": "Uang Masuk, 12 Bulan Terakhir", "Recent Activity": "Aktivitas Terbaru",
  "Send payment reminder": "Kirim pengingat bayar", "Active orders by stage": "Order aktif per tahap", "Cash received per month": "Uang masuk per bulan",

  /* pipeline */
  "List View": "Tampilan Daftar", "to collect now": "bisa ditagih sekarang", "still to collect": "belum tertagih", "No customer": "Tanpa pelanggan", "paid": "lunas",

  /* orders list */
  "Export CSV": "Ekspor CSV", "Record Past Order": "Catat Order Lama", "All active": "Semua aktif", "Has balance due": "Ada sisa tagihan",
  "All orders": "Semua order", "All categories": "Semua kategori", "Uncategorised": "Tanpa kategori", "Any month": "Semua bulan",
  "Any payment": "Semua pembayaran", "Down payment": "DP", "Paid upfront": "Lunas di depan", "Job / Customer": "Pekerjaan / Pelanggan",
  "Status": "Status", "Due": "Tenggat", "Total": "Total", "Balance": "Sisa", "Search order number, customer, job, notes": "Cari nomor order, pelanggan, pekerjaan, catatan",
  "Filter and sort": "Saring dan urutkan", "Filter and sort this column": "Saring dan urutkan kolom ini", "Saving…": "Menyimpan…",

  /* calendar */
  "Due dates of your orders": "Tenggat order Anda", "Today": "Hari ini", "Delivered": "Terkirim", "Estimated date": "Perkiraan tanggal",
  "Previous month": "Bulan sebelumnya", "Next month": "Bulan berikutnya",

  /* customers */
  "Add Customer": "Tambah Pelanggan", "Repeat Customers": "Pelanggan Berulang", "Total Paid": "Total Dibayar", "All customers": "Semua pelanggan",
  "Repeat customers": "Pelanggan berulang", "With balance due": "Ada sisa tagihan", "Without WhatsApp number": "Tanpa nomor WhatsApp",
  "Latest order first": "Order terbaru dulu", "Most orders": "Order terbanyak", "Highest total paid": "Total bayar tertinggi", "Name, A to Z": "Nama, A sampai Z",
  "Customer": "Pelanggan", "Last Order": "Order Terakhir", "Repeat": "Berulang", "No WhatsApp number": "Tanpa nomor WhatsApp",
  "Search name, WhatsApp number, notes": "Cari nama, nomor WhatsApp, catatan", "Edit": "Ubah", "Average Order": "Rata-rata Order", "Balance Due": "Sisa Tagihan",
  "Details": "Detail", "Name": "Nama", "Source": "Sumber", "First Order": "Order Pertama", "Spending by Category": "Belanja per Kategori",
  "Merge with Another Customer": "Gabungkan dengan Pelanggan Lain", "Delete Customer": "Hapus Pelanggan", "Edit customer": "Ubah pelanggan",

  /* workers */
  "People who do the work, what they are assigned, and what you still owe them.": "Orang yang mengerjakan order, tugas mereka, dan honor yang belum dibayar.",
  "Add Worker": "Tambah Pekerja", "Worker Pay Owed": "Honor Belum Dibayar", "Paid This Month": "Dibayar Bulan Ini", "Active Orders Unassigned": "Order Aktif Tanpa Pekerja",
  "assign them on the order page": "tugaskan di halaman order", "No workers yet. Add the people who work on your orders.": "Belum ada pekerja. Tambahkan orang yang mengerjakan order Anda.",
  "Payables: Worker Pay Owed": "Utang: Honor Pekerja", "Nothing owed to workers.": "Tidak ada honor yang belum dibayar.", "Active Orders Without a Worker": "Order Aktif Tanpa Pekerja",

  /* price list */
  "Match Old Orders": "Cocokkan Order Lama", "Copy as Text": "Salin sebagai Teks", "Add Category": "Tambah Kategori", "Add Service": "Tambah Layanan",
  "Internal reference": "Referensi internal", "Category": "Kategori", "Group": "Grup", "Service": "Layanan", "From (Rp)": "Dari (Rp)", "To (Rp)": "Sampai (Rp)",
  "Unit": "Satuan", "Note": "Catatan", "Search services": "Cari layanan", "Move up": "Naikkan", "Move down": "Turunkan", "Add a row below": "Tambah baris di bawah", "Delete": "Hapus",
  "Click any cell to edit it; the change is saved when you leave the cell or press Enter (Esc cancels). Use the arrows to change the order, + to add a row below, and the bin to delete. Every column can be filtered with ▾.":
    "Ketuk sel untuk mengubah; perubahan tersimpan saat Anda pindah sel atau menekan Enter (Esc membatalkan). Panah untuk mengubah urutan, + untuk menambah baris, ikon tempat sampah untuk menghapus. Setiap kolom bisa disaring dengan ▾.",

  /* estimate */
  "Combines the price list, past orders, difficulty and deadline.": "Menggabungkan daftar harga, order lama, tingkat kesulitan, dan tenggat.",
  "Job": "Pekerjaan", "Service from Price List": "Layanan dari Daftar Harga", "None, estimate from past orders": "Tidak ada, perkirakan dari order lama",
  "Quantity": "Jumlah", "Position in Price Range": "Posisi dalam Rentang Harga", "Starting price": "Harga awal", "Middle of range": "Tengah rentang", "Top of range": "Batas atas",
  "Difficulty": "Kesulitan", "Easy (×1,0)": "Mudah (×1,0)", "Medium (×1,3)": "Sedang (×1,3)", "Hard (×1,6)": "Sulit (×1,6)", "Price Basis": "Dasar Harga",
  "Automatic": "Otomatis", "Price list": "Daftar harga", "Past orders, median": "Order lama, median", "Past orders, average": "Order lama, rata-rata",
  "Worker pay + margin": "Honor pekerja + margin", "Keywords to Match Past Orders": "Kata Kunci untuk Mencari Order Lama", "Down Payment Time": "Waktu DP",
  "Due Date": "Tenggat", "Worker Pay (Rp, optional)": "Honor Pekerja (Rp, opsional)", "Margin (%)": "Margin (%)",
  "Automatic uses the price list first, then the median of similar past orders, then worker pay. Rush applies when the time from down payment to due date is under 24 hours: premium = (24 − hours) ÷ 24, so a 0-hour job doubles.":
    "Otomatis memakai daftar harga dulu, lalu median order lama yang mirip, lalu honor pekerja. Biaya kilat berlaku jika jarak DP ke tenggat kurang dari 24 jam: tambahan = (24 − jam) ÷ 24, jadi order 0 jam jadi 2 kali lipat.",
  "Suggested Price": "Harga Saran", "Pick a service, enter keywords that match past orders, or enter the worker pay.": "Pilih layanan, isi kata kunci order lama, atau isi honor pekerja.",
  "Price References": "Acuan Harga", "Past orders, range": "Order lama, rentang", "Similar Past Orders": "Order Lama yang Mirip",
  "Enter keywords, or pick a service, to find similar past orders.": "Isi kata kunci atau pilih layanan untuk mencari order lama yang mirip.", "e.g. makalah, ppt, jurnal sinta": "mis. makalah, ppt, jurnal sinta",

  /* receivables, cash book, expenses, P&L, reports */
  "Under 1 day": "Kurang dari 1 hari", "1–7 days": "1–7 hari", "8–30 days": "8–30 hari", "Over 30 days": "Lebih dari 30 hari",
  "Invoiced, Awaiting Payment": "Sudah Ditagih, Menunggu Bayar", "oldest first": "terlama dulu", "Balance Due on Completion": "Sisa Ditagih Saat Selesai", "payable on completion": "dibayar saat selesai",
  "In and out": "Masuk dan keluar", "Money in": "Uang masuk", "Money out": "Uang keluar", "Opening Balance": "Saldo Awal", "Money In": "Uang Masuk", "Money Out": "Uang Keluar",
  "Closing Balance": "Saldo Akhir", "Date": "Tanggal", "Ref.": "Ref.", "Description": "Keterangan", "In": "Masuk", "Out": "Keluar",
  "Built from order payments (dated by each order's timeline) and Expenses. Edit either and the ledger follows. The opening balance is everything recorded before this month.":
    "Disusun dari pembayaran order (tanggal mengikuti timeline order) dan Pengeluaran. Ubah salah satunya, buku kas ikut berubah. Saldo awal = semua yang tercatat sebelum bulan ini.",
  "Add Expense": "Tambah Pengeluaran", "Cash Received": "Uang Masuk", "Net Profit": "Laba Bersih", "Profit Margin": "Margin Laba", "Expenses per Month": "Pengeluaran per Bulan",
  "By Category": "Per Kategori", "No expenses this month.": "Tidak ada pengeluaran bulan ini.", "Entries": "Catatan", "No expenses recorded in this period.": "Tidak ada pengeluaran di periode ini.",
  "Expenses per month": "Pengeluaran per bulan", "Revenue": "Pendapatan", "Net Margin": "Margin Bersih", "Net Profit per Month": "Laba Bersih per Bulan",
  "Payments received": "Pembayaran diterima", "Refunds": "Pengembalian dana", "No expenses recorded": "Belum ada pengeluaran", "Total expenses": "Total pengeluaran",
  "Net profit": "Laba bersih", "Net profit per month": "Laba bersih per bulan", "New Orders": "Order Baru", "Paid Orders": "Order Lunas", "Unpaid Now": "Belum Dibayar Saat Ini",
  "all active orders": "semua order aktif", "Cash Received per Day": "Uang Masuk per Hari", "Cash Receipts": "Penerimaan Kas", "Final Payment": "Pelunasan", "Down Payment": "DP",
  "No expenses in this period.": "Tidak ada pengeluaran di periode ini.", "Cash received per day": "Uang masuk per hari",

  /* insights */
  "6 months": "6 bulan", "12 months": "12 bulan", "24 months": "24 bulan", "All time": "Semua waktu", "On-Time Delivery": "Kirim Tepat Waktu",
  "Time to Down Payment": "Waktu sampai DP", "median, invoice to payment": "median, dari invoice ke pembayaran", "Cash Received per Month": "Uang Masuk per Bulan",
  "New Orders per Month": "Order Baru per Bulan", "Average Order Value per Month": "Rata-rata Nilai Order per Bulan", "Revenue by Category": "Pendapatan per Kategori",
  "Top Customers by Payments": "Pelanggan dengan Pembayaran Terbesar", "Orders by Source": "Order per Sumber", "Not recorded": "Tidak dicatat",
  "Top Services from the Price List": "Layanan Terlaris dari Daftar Harga", "Orders by Weekday": "Order per Hari", "Orders by Hour": "Order per Jam",
  "New orders per month": "Order baru per bulan", "Average order value": "Rata-rata nilai order", "Orders by weekday": "Order per hari", "Orders by hour of day": "Order per jam",

  /* AI */
  "DeepSeek, with access to every order, customer, payment and expense. Its changes are logged on the order and can be undone there.":
    "DeepSeek, dengan akses ke semua order, pelanggan, pembayaran, dan pengeluaran. Perubahannya tercatat di order dan bisa dibatalkan di sana.",
  "Conversation": "Percakapan", "New Chat": "Chat Baru", "Ask about your orders, customers and money, or tell the assistant what to change.": "Tanyakan soal order, pelanggan, dan keuangan, atau minta asisten mengubah sesuatu.",
  "Send": "Kirim", "Questions and the data the assistant looks up are sent to DeepSeek.": "Pertanyaan dan data yang dibaca asisten dikirim ke DeepSeek.", "Type a question or an instruction": "Ketik pertanyaan atau perintah",

  /* activity */
  "Every change made in the system, newest first.": "Semua perubahan di sistem, terbaru di atas.", "Show more": "Tampilkan lagi", "Filter": "Saring",

  /* settings */
  "Changes apply everywhere at once: documents, messages, reports and every existing order.": "Perubahan langsung berlaku di semua tempat: dokumen, pesan, laporan, dan semua order.",
  "Business": "Usaha", "Business Name": "Nama Usaha", "Tagline under the Name": "Tagline di Bawah Nama", "Admin WhatsApp Number": "Nomor WhatsApp Admin", "QRIS NMID": "NMID QRIS",
  "Document Footer": "Footer Dokumen", "Change Logo": "Ganti Logo", "Change QRIS": "Ganti QRIS", "Bank Transfer": "Transfer Bank", "Bank": "Bank", "Account Number": "Nomor Rekening",
  "Account Holder (printed masked)": "Nama Pemilik Rekening (dicetak disamarkan)", "Default Payment Method for New Orders": "Metode Bayar Bawaan untuk Order Baru",
  "QRIS": "QRIS", "Bank transfer": "Transfer bank", "Printed as:": "Dicetak sebagai:", ". The details are stored with your data, not in the app's public code.": ". Detail ini disimpan bersama data Anda, bukan di kode publik aplikasi.",
  "Numbering & Payment": "Penomoran & Pembayaran", "Last Order Number": "Nomor Order Terakhir", "Default Down Payment (%)": "DP Bawaan (%)", "Monthly Revenue Target (Rp)": "Target Pendapatan Bulanan (Rp)",
  "Next order number:": "Nomor order berikutnya:", ". In document numbers,": ". Dalam nomor dokumen,", "becomes the order number. Changing a format renumbers the documents of every order.": "diganti nomor order. Mengubah format akan menomori ulang dokumen semua order.",
  "Revisions": "Revisi", "Maximum Revisions": "Maksimal Revisi", "Revision Period (hours)": "Masa Revisi (jam)", "Revision Terms (one per line, printed on the Receipt)": "Ketentuan Revisi (satu per baris, dicetak di Kuitansi)",
  "and": "dan", "in the terms are filled from the two numbers above, so the text and the revision counter always agree.": "di ketentuan diisi dari dua angka di atas, jadi teks dan penghitung revisi selalu sama.",
  "WhatsApp Message Templates": "Template Pesan WhatsApp",
  "Pick a message to see it as the customer will on WhatsApp. Edit Template changes the wording for every order; codes such as {total} are filled in from each order.":
    "Pilih pesan untuk melihatnya seperti yang diterima pelanggan di WhatsApp. Ubah Template mengganti kalimat untuk semua order; kode seperti {total} diisi dari tiap order.",
  "Down Payment Invoice": "Invoice DP", "Invoice (Full Payment Upfront)": "Invoice (Lunas di Depan)", "Invoice (No Down Payment)": "Invoice (Tanpa DP)",
  "Down Payment Receipt": "Kuitansi DP", "Receipt (Paid in Full Upfront)": "Kuitansi (Lunas di Depan)", "Final Payment Invoice": "Invoice Pelunasan", "Final Payment Receipt": "Kuitansi Pelunasan",
  "Files Delivered (Paid Upfront)": "File Dikirim (Lunas di Depan)", "Additional Charge Invoice": "Invoice Biaya Tambahan", "Additional Charge Receipt": "Kuitansi Biaya Tambahan",
  "Payment Reminder": "Pengingat Pembayaran", "Order Closed (Thank You)": "Order Ditutup (Terima Kasih)", "Edit Template": "Ubah Template", "Lists": "Daftar Pilihan",
  "Order Sources (one per line)": "Sumber Order (satu per baris)", "Expense Categories (one per line)": "Kategori Pengeluaran (satu per baris)",
  "Order categories are fixed: HQ (general services and mindbytehq), TECHNO (mindbyte_techno) and PRAXIS (mindbyte_praxis). Picking a service from the price list sets it.":
    "Kategori order tetap: HQ (layanan umum dan mindbytehq), TECHNO (mindbyte_techno), dan PRAXIS (mindbyte_praxis). Memilih layanan dari daftar harga akan mengisinya.",
  "Cloud Database (GitHub)": "Database Online (GitHub)",
  "Data is saved to a private GitHub repository a few seconds after each change. Each save is a commit, so the full history is kept and any earlier version can be restored. The device copy keeps working offline.":
    "Data disimpan ke repository GitHub privat beberapa detik setelah setiap perubahan. Setiap simpanan tercatat, jadi seluruh riwayat tersimpan dan versi lama bisa dipulihkan. Salinan di perangkat tetap bisa dipakai tanpa internet.",
  "Signed in as": "Masuk sebagai", "Sync Now": "Sinkronkan Sekarang", "Version History": "Riwayat Versi", "Sign Out": "Keluar", "Sign-in Methods": "Cara Masuk", "Try Again": "Coba Lagi",
  "Phone Notifications": "Notifikasi HP", "Data Backup": "Cadangan Data",
  "Data is stored in this browser on this device. Download a backup regularly, and use it to move your data to another device.": "Data tersimpan di browser perangkat ini. Unduh cadangan secara rutin, dan pakai untuk memindahkan data ke perangkat lain.",
  "No backup has been downloaded yet.": "Belum pernah mengunduh cadangan.", "Download Backup": "Unduh Cadangan", "Import WhatsApp Contacts (.vcf)": "Impor Kontak WhatsApp (.vcf)",
  "Restore from Backup": "Pulihkan dari Cadangan", "Reload Price List from PDF": "Muat Ulang Daftar Harga Bawaan", "Delete All Data": "Hapus Semua Data",
  "Proofs of payment, logo and QRIS images are not included in the backup file.": "Bukti bayar, logo, dan gambar QRIS tidak ikut di file cadangan.",
  "About": "Tentang", "Services": "Layanan", "Storage": "Penyimpanan", "This device (IndexedDB)": "Perangkat ini (IndexedDB)", "Version": "Versi", "Save Settings": "Simpan Pengaturan",
  "e.g. BCA": "mis. BCA", "0 = off": "0 = mati", "Message": "Pesan",

  /* order form */
  "Fields marked": "Kolom bertanda", "are required. The document preview updates as you type.": "wajib diisi. Pratinjau dokumen ikut berubah saat Anda mengetik.",
  "Order": "Order", "Order Number": "Nomor Order", "Order Date": "Tanggal Order", "Job Description": "Nama Pekerjaan", "Brand": "Brand",
  "Automatic (from the services)": "Otomatis (dari layanan)", "MINDBYTE (general services)": "MINDBYTE (layanan umum)", "mindbyte_praxis (journals & SINTA)": "mindbyte_praxis (jurnal & SINTA)",
  "mindbytehq (research)": "mindbytehq (riset)", "mindbyte_techno (IT services)": "mindbyte_techno (layanan IT)", "Order Source": "Sumber Order", "Due Date Type": "Jenis Tenggat",
  "Exact date and time": "Tanggal dan jam pasti", "Estimated range": "Perkiraan rentang", "From": "Dari", "Estimated Date": "Perkiraan Tanggal", "Customer Name": "Nama Pelanggan",
  "WhatsApp Number": "Nomor WhatsApp", "The name and number are stored once on the customer record, so a change here updates every order of this customer.": "Nama dan nomor disimpan di data pelanggan, jadi perubahan di sini ikut mengubah semua order pelanggan ini.",
  "Line Items": "Rincian Pekerjaan", "Add Line": "Tambah Baris", "Qty": "Jml", "Unit Price (Rp)": "Harga Satuan (Rp)", "Payment": "Pembayaran", "Discount (Rp)": "Diskon (Rp)",
  "Down payment 50%": "DP 50%", "Full payment 100%": "Lunas 100%", "Other down payment %": "DP % lain", "Down Payment (%)": "DP (%)", "Payment Method": "Metode Bayar",
  "Down payment 100% = full payment upfront: one Invoice, then one Receipt once paid. Otherwise the order gets a Down Payment Invoice, a Down Payment Receipt, a Final Payment Invoice and a Final Payment Receipt. With QRIS, the QR code is a separate page sent next to each invoice; with bank transfer, the account is printed on the invoice.":
    "DP 100% = lunas di depan: satu Invoice, lalu satu Kuitansi setelah dibayar. Selain itu order mendapat Invoice DP, Kuitansi DP, Invoice Pelunasan, dan Kuitansi Pelunasan. Dengan QRIS, kode QR jadi halaman terpisah di samping tiap invoice; dengan transfer bank, rekening dicetak di invoice.",
  "Subtotal": "Subtotal", "Notes": "Catatan", "Notes to Customer (printed on documents)": "Catatan untuk Pelanggan (dicetak di dokumen)", "Internal Memo (never shown to the customer)": "Memo Internal (tidak pernah dilihat pelanggan)",
  "Document Preview": "Pratinjau Dokumen", "Cancel": "Batal", "Save Order": "Simpan Order", "e.g. Introduction to Economics Paper": "mis. Makalah Pengantar Ekonomi",
  "Type to find or add a customer": "Ketik untuk mencari atau menambah pelanggan", "e.g. 15-page paper with references": "mis. makalah 15 halaman dengan daftar pustaka", "Remove line": "Hapus baris",
  "e.g. .docx format, Times New Roman 12 pt, 1.5 spacing.": "mis. format .docx, Times New Roman 12 pt, spasi 1,5.", "e.g. worker, files, special agreements": "mis. pekerja, file, kesepakatan khusus",

  /* order page */
  "Order Timeline": "Timeline Order", "Enter the dates on which each stage actually took place. These dates appear on the documents and in the reports.": "Isi tanggal sebenarnya tiap tahap. Tanggal ini muncul di dokumen dan laporan.",
  "Payment Type": "Jenis Pembayaran", "Down payment, then final payment": "DP, lalu pelunasan", "Paid in full upfront": "Lunas di depan", "Current Status": "Status Sekarang",
  "Order received": "Order diterima", "Down payment received": "DP diterima", "Full payment received": "Pembayaran penuh diterima", "Final payment invoice issued": "Invoice pelunasan dikirim",
  "Final payment received": "Pelunasan diterima", "Files delivered": "File dikirim", "Order closed": "Order ditutup", "Invoice": "Invoice", "Receipt": "Kuitansi", "Customer Documents": "Dokumen Pelanggan",
  "Download PNG": "Unduh PNG", "Download PDF": "Unduh PDF", "Send via WhatsApp": "Kirim lewat WhatsApp", "Copy Message": "Salin Pesan",
  "A new version is available.": "Versi baru tersedia.", "Update to get the latest changes.": "Perbarui untuk mendapat perubahan terbaru.", "Update Now": "Perbarui Sekarang", "Updating…": "Memperbarui…", "Later": "Nanti",
  "Send to Customer": "Kirim ke Client", "1. Send Message": "1. Kirim Pesan", "2. Send PDF File": "2. Kirim File PDF", "Send PDF": "Kirim PDF", "Share PDF": "Bagikan PDF",
  "Step 1 opens the customer's chat with the message filled in: tap send in WhatsApp. Step 2 shares the PDF: choose WhatsApp, then the same chat.": "Langkah 1 membuka chat client dengan pesan sudah terisi: tekan kirim di WhatsApp. Langkah 2 membagikan PDF: pilih WhatsApp, lalu chat yang sama.",
  "Add the customer's WhatsApp number to send from here.": "Isi nomor WhatsApp client supaya bisa kirim dari sini.",
  "This customer has no WhatsApp number": "Client ini belum punya nomor WhatsApp", "PDF downloaded: attach it in the customer's WhatsApp chat": "PDF terunduh: lampirkan di chat WhatsApp client",
  "The PDF is ready. Tap Share, choose WhatsApp, then pick the customer's chat (it is at the top after step 1).": "PDF sudah siap. Ketuk Bagikan, pilih WhatsApp, lalu pilih chat client (ada di paling atas setelah langkah 1).",
  "On a phone, Send via WhatsApp shares the PNG together with the message. On a computer it opens the chat with the message; attach the downloaded PNG.": "Di HP, Kirim lewat WhatsApp membagikan PNG bersama pesannya. Di komputer, chat dibuka dengan pesannya; lampirkan PNG yang sudah diunduh.",
  "WhatsApp Message": "Pesan WhatsApp", "Internal Memo": "Memo Internal", "Saved automatically.": "Tersimpan otomatis.", "Activity": "Aktivitas", "Copy": "Salin", "Paid in full.": "Lunas.",
  "Set the stage of the work:": "Atur tahap pekerjaan:", "Revision": "Revisi", "Summary": "Ringkasan", "Add customer": "Tambah pelanggan", "Amount Paid": "Sudah Dibayar",
  "Assigned Worker": "Pekerja", "Nobody is assigned to this order.": "Belum ada pekerja untuk order ini.", "Assign Worker": "Tugaskan Pekerja", "Proof of Payment": "Bukti Bayar",
  "None": "Kosong", "No proof attached": "Belum ada bukti", "Upload": "Unggah", "Free minor revisions used": "Revisi kecil gratis terpakai", "Until": "Sampai",
  "Nothing recorded yet. Minor revisions are free; major revisions and additions within the same scope are charged on top of the order.": "Belum ada catatan. Revisi kecil gratis; revisi besar dan tambahan dalam lingkup yang sama ditagih di luar harga order.",
  "Minor Revision (Free)": "Revisi Kecil (Gratis)", "Major Revision (Paid)": "Revisi Besar (Berbayar)", "Add Extra Work (Paid)": "Tambah Pekerjaan (Berbayar)", "Revisions & Add-ons": "Revisi & Tambahan",
  "Costs": "Biaya", "No costs recorded for this order.": "Belum ada biaya untuk order ini.", "Record Cost": "Catat Biaya", "Edit Order": "Ubah Order", "Duplicate as New Order": "Duplikat jadi Order Baru",
  "Revert to Previous Status": "Kembalikan ke Status Sebelumnya", "Delete Order": "Hapus Order", "Only visible to you": "Hanya terlihat oleh Anda", "Undo last change": "Batalkan perubahan terakhir",
  "Undo": "Batalkan", "Redo": "Ulangi", "Edit timeline": "Ubah timeline", "Copy the WhatsApp message for this stage": "Salin pesan WhatsApp untuk tahap ini", "Edit order": "Ubah order",
  "No customer on this order.": "Order ini belum punya pelanggan.", "The documents print \"Bill To -\" and WhatsApp cannot open the chat. Add the customer before sending the invoice.": "Dokumen akan tertulis \"Bill To -\" dan WhatsApp tidak bisa membuka chat. Isi pelanggan sebelum mengirim invoice.",
  "All orders without a customer": "Semua order tanpa pelanggan", "Payment Terms": "Skema Bayar", "Paid in full": "Lunas penuh", "Full Payment": "Pembayaran Penuh", "Cancel Order": "Batalkan Order",
  "Paid by QRIS:": "Dibayar lewat QRIS:", "Existing customer": "Pelanggan lama", "Save Changes": "Simpan Perubahan", "Customer": "Pelanggan", "WhatsApp": "WhatsApp",

  /* orders without a customer, price list matching */
  "Orders Without a Customer": "Order Tanpa Pelanggan", "Fill in the customer before sending an invoice.": "Isi pelanggan sebelum mengirim invoice.",
  "Without a customer the documents print \"Bill To -\" and WhatsApp cannot open the chat. Type the real name (and number if you have it); nothing is filled in automatically.":
    "Tanpa pelanggan, dokumen tertulis \"Bill To -\" dan WhatsApp tidak bisa membuka chat. Ketik nama asli (dan nomor jika ada); tidak ada yang diisi otomatis.",
  "Active orders only": "Hanya order aktif", "All orders (including completed)": "Semua order (termasuk selesai)", "Save": "Simpan", "Customer name": "Nama pelanggan",
  "WhatsApp (optional)": "WhatsApp (opsional)", "WhatsApp number": "Nomor WhatsApp", "Price List Matching": "Pencocokan Daftar Harga", "Save Ticked Matches": "Simpan yang Dicentang",
  "Check every suggestion before saving.": "Periksa setiap saran sebelum menyimpan.", "All lines": "Semua baris", "Lines with an amount": "Baris dengan nominal",
  "Lines without an amount (Nominal tidak tercatat)": "Baris tanpa nominal", "Tick shown lines with a match of 45% or more": "Centang baris dengan kecocokan 45% ke atas",
  "Untick all": "Hapus semua centang", "OK": "OK", "Order line": "Baris order", "Price list code": "Kode daftar harga", "Match": "Kecocokan", "No match": "Tidak cocok",
  "Pick another": "Pilih lain", "(no description)": "(tanpa keterangan)", "Search order, job or line": "Cari order, pekerjaan, atau baris", "Approve": "Setujui",
  "Each old order line without a price list code gets up to 5 suggestions from the price list, ranked by matching words in the line and the job title. Only lines you tick are saved; prices, names and amounts on the orders do not change. The order's category follows the linked service (HQ, TECHNO or PRAXIS) unless a brand was chosen on the order.":
    "Setiap baris order lama tanpa kode daftar harga mendapat sampai 5 saran dari daftar harga, diurutkan dari kata yang cocok di baris dan nama pekerjaan. Hanya baris yang dicentang yang disimpan; harga, nama, dan nominal order tidak berubah. Kategori order mengikuti layanan yang ditautkan (HQ, TECHNO, atau PRAXIS) kecuali brand sudah dipilih di order.",

  /* common dialogs and buttons */
  "Down Payment Invoice Number": "Nomor Invoice DP", "Down Payment Receipt Number": "Nomor Kuitansi DP", "Final Payment Invoice Number": "Nomor Invoice Pelunasan", "Final Payment Receipt Number": "Nomor Kuitansi Pelunasan",
  "Confirm": "Konfirmasi", "Reload price list": "Muat ulang daftar harga", "Replace": "Ganti", "Close": "Tutup", "Done": "Selesai", "Yes": "Ya", "No": "Tidak", "Add": "Tambah", "Remove": "Hapus", "Amount": "Nominal", "Optional": "Opsional",
  "Update now": "Perbarui sekarang", "Later": "Nanti", "Sign in": "Masuk", "Email": "Email", "Password": "Kata sandi",

  /* notifications (toasts) */
  "'Up to' must be higher than the starting price": "'Sampai' harus lebih tinggi dari harga awal", "Add a worker first": "Tambahkan pekerja dulu", "Alerts saved": "Notifikasi disimpan",
  "All data deleted": "Semua data dihapus", "Already paid. Delete the payment in Expenses to change it.": "Sudah dibayar. Hapus pembayarannya di Pengeluaran untuk mengubah.",
  "Amount is required": "Nominal wajib diisi", "Business name is required": "Nama usaha wajib diisi", "Category is required": "Kategori wajib diisi", "Category name is required": "Nama kategori wajib diisi",
  "Could not copy automatically": "Tidak bisa menyalin otomatis", "Could not save settings": "Pengaturan gagal disimpan", "Customer deleted": "Pelanggan dihapus", "Customer saved": "Pelanggan disimpan",
  "Customers merged": "Pelanggan digabung", "Date is required": "Tanggal wajib diisi", "Dates must be in chronological order": "Tanggal harus berurutan",
  "Describe what the customer asked for": "Jelaskan permintaan pelanggan", "Downloading is not possible here": "Tidak bisa mengunduh di sini",
  "Enter a price, or a note for a rule without a price": "Isi harga, atau catatan untuk aturan tanpa harga", "Enter the amount received": "Isi nominal yang diterima",
  "Enter the fee, or record it as a minor revision": "Isi biayanya, atau catat sebagai revisi kecil", "Expense deleted": "Pengeluaran dihapus", "File not found on this device": "File tidak ada di perangkat ini",
  "Image saved": "Gambar disimpan", "Installed. Open MINDBYTE from your home screen or app list.": "Terpasang. Buka MINDBYTE dari layar utama atau daftar aplikasi.",
  "Line added from the price list": "Baris ditambahkan dari daftar harga", "Maximum file size is 20 MB": "Ukuran file maksimal 20 MB", "Name is required": "Nama wajib diisi",
  "No contacts with a phone number found in this file": "Tidak ada kontak bernomor di file ini", "Notifications are off for this device": "Notifikasi mati untuk perangkat ini",
  "Notifications are on for this device": "Notifikasi aktif untuk perangkat ini", "Order deleted": "Order dihapus", "Order updated": "Order diperbarui", "Passkey removed": "Passkey dihapus",
  "Price list reloaded": "Daftar harga dimuat ulang", "Restoring…": "Memulihkan…", "Service deleted": "Layanan dihapus", "Service name is required": "Nama layanan wajib diisi",
  "Settings saved": "Pengaturan disimpan", "Sign in first": "Masuk dulu", "Template saved. Every order now uses this wording.": "Template disimpan. Semua order sekarang memakai kalimat ini.",
  "The Excel module needs internet. Try again when online.": "Modul Excel butuh internet. Coba lagi saat online.", "The template cannot be empty": "Template tidak boleh kosong",
  "This category already exists": "Kategori ini sudah ada", "This file is not a valid backup": "File ini bukan cadangan yang valid", "Tick at least one line first": "Centang minimal satu baris dulu",
  "Worker deleted": "Pekerja dihapus", "Worker payment recorded": "Pembayaran pekerja dicatat",
  "taken from \"Price List Twitter\". Prices are starting prices; \"To\" is the usual upper limit. Changing a price here does not change orders already made.":
    "dari price list HQ, PRAXIS, dan TECHNO (berlaku 12 November 2026). Harga adalah harga mulai; \"Sampai\" adalah batas atas rentang. Mengubah harga di sini tidak mengubah order yang sudah ada.",
  "no expenses recorded": "belum ada pengeluaran", "Order saved": "Order disimpan", "Copied": "Tersalin", "Saved": "Tersimpan"
};

/* dates: month and weekday names, only inside text that looks like a date */
const MON = { January: "Januari", February: "Februari", March: "Maret", April: "April", May: "Mei", June: "Juni", July: "Juli", August: "Agustus", September: "September", October: "Oktober", November: "November", December: "Desember",
  Jan: "Jan", Feb: "Feb", Mar: "Mar", Apr: "Apr", Jun: "Jun", Jul: "Jul", Aug: "Agu", Sep: "Sep", Sept: "Sep", Oct: "Okt", Nov: "Nov", Dec: "Des" };
const DAY = { Monday: "Senin", Tuesday: "Selasa", Wednesday: "Rabu", Thursday: "Kamis", Friday: "Jumat", Saturday: "Sabtu", Sunday: "Minggu",
  Mon: "Sen", Tue: "Sel", Wed: "Rab", Thu: "Kam", Fri: "Jum", Sat: "Sab", Sun: "Min" };
const MRE = "(?:January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|Jun|Jul|Aug|Sept|Sep|Oct|Nov|Dec)";
const dateRe = new RegExp(`(\\d{1,2} ${MRE}\\b|\\b${MRE} \\d{4}|\\b(?:Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day, )`);
const D = s => !dateRe.test(s) ? s : s
  .replace(new RegExp(`\\b${MRE}\\b`, "g"), m => MON[m] || m)
  .replace(/\b(Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\b/g, m => DAY[m]);
/* lone short names: calendar headers and chart axes */
const SHORT = { ...MON, May: "Mei", ...DAY };

const P = [
  [/^(\d+) orders?$/, "$1 order"], [/^(\d+) customers? ·$/, "$1 pelanggan ·"], [/^(\d+) of (\d+) customers$/, "$1 dari $2 pelanggan"],
  [/^(\d+) days?$/, "$1 hari"], [/^(\d+) days? ago$/, "$1 hari lalu"], [/^(\d+) days? overdue$/, "lewat $1 hari"], [/^(\d+) hours? overdue$/, "lewat $1 jam"],
  [/^(\d+) minutes?$/, "$1 menit"], [/^(\d+) entr(?:y|ies)$/, "$1 catatan"], [/^(\d+) items?$/, "$1 item"], [/^(\d+) invoices?$/, "$1 invoice"],
  [/^(\d+) invoices?: (.+)$/, "$1 invoice: $2"], [/^(\d+) in progress$/, "$1 dikerjakan"], [/^(\d+) in total$/, "$1 total"], [/^(\d+) cancelled$/, "$1 batal"],
  [/^(\d+) per month$/, "$1 per bulan"], [/^(Rp\s?[\d.]+) per month$/, "$1 per bulan"], [/^(\d+)% margin$/, "margin $1%"], [/^(\d+)% of customers$/, "$1% pelanggan"],
  [/^Waiting (\d+) days?$/, "Menunggu $1 hari"], [/^(\d+) days? · DP invoice$/, "$1 hari · invoice DP"], [/^(\d+) days? · final invoice$/, "$1 hari · invoice pelunasan"],
  [/^(\d+) days? · add-on invoice$/, "$1 hari · invoice tambahan"], [/^(\d+) orders past the due date$/, "$1 order lewat tenggat"], [/^(\d+) orders ready to close$/, "$1 order siap ditutup"],
  [/^(\d+) orders? without a customer$/, "$1 order tanpa pelanggan"], [/^(\d+) active orders? without a customer name \(invoice prints "Bill To -"\)$/, "$1 order aktif tanpa nama pelanggan (invoice tertulis \"Bill To -\")"],
  [/^(\d+) active orders? whose customer has no WhatsApp number$/, "$1 order aktif yang pelanggannya tanpa nomor WhatsApp"],
  [/^(\d+) active orders? · (\d+) orders? in total$/, "$1 order aktif · $2 order total"], [/^(\d+) active orders? · (Rp\s?[\d.]+) not yet received$/, "$1 order aktif · $2 belum diterima"],
  [/^([\d.]+) of ([\d.]+) orders · (Rp\s?[\d.]+) total · (Rp\s?[\d.]+) unpaid$/, "$1 dari $2 order · total $3 · belum dibayar $4"],
  [/^(\d+) of (\d+) delivered on time$/, "$1 dari $2 dikirim tepat waktu"], [/^(\d+) of (\d+) services in (\d+) categories$/, "$1 dari $2 layanan dalam $3 kategori"],
  [/^(Rp\s?[\d.]+) balance$/, "sisa $1"], [/^(Rp\s?[\d.]+) due$/, "tagihan $1"], [/^worth (Rp\s?[\d.]+)$/, "senilai $1"], [/^median (Rp\s?[\d.]+)$/, "median $1"],
  [/^(Rp\s?[\d.]+) in revisions and add-ons not yet paid$/, "$1 revisi dan tambahan belum dibayar"],
  [/^(Rp\s?[\d.]+) invoiced over (\d+) hours ago, still unpaid$/, "$1 sudah ditagih lebih dari $2 jam lalu, belum dibayar"],
  [/^(Rp\s?[\d.]+) owed by customers in total · (Rp\s?[\d.]+) invoiced and due now$/, "Total piutang pelanggan $1 · $2 sudah ditagih dan jatuh tempo"],
  [/^Used in (\d+) orders?$/, "Dipakai di $1 order"], [/^Saving (\d+) files…$/, "Menyimpan $1 file…"], [/^Last checked under (\d+) hours? ago\.$/, "Terakhir dicek kurang dari $1 jam lalu."],
  [/^(\d+)\/(\d+) used · open until you close it$/, "$1/$2 terpakai · terbuka sampai Anda menutupnya"], [/^GitHub error (\d+)$/, "Kesalahan GitHub $1"], [/^Sign-in server error (\d+)$/, "Kesalahan server masuk $1"],
  [/^([\d,]+) per month$/, "$1 per bulan"],
  [/^every download includes the QRIS page\. PDF = one file with (\d+) pages, PNG = (\d+) images\. (.*)$/, (m, a, b, c) => `setiap unduhan menyertakan halaman QRIS. PDF = satu file berisi ${a} halaman, PNG = ${b} gambar. ` +
    ({ "The QRIS code carries the amount (dynamic QRIS).": "Kode QRIS sudah berisi nominal (QRIS dinamis).", "Preparing the QRIS code with the amount…": "Menyiapkan kode QRIS dengan nominal…",
       "The QRIS page shows the static code: the customer types the amount.": "Halaman QRIS memakai kode statis: pelanggan mengetik nominalnya." }[c] || c)],
  [/^Changing the order number also changes the numbers on every document of this order \((.+)\)\.$/, "Mengubah nomor order juga mengubah nomor semua dokumen order ini ($1)."],
  [/^until (.+) \(renewed each day the app is used\)\. The GitHub token is kept on the sign-in server, not in this browser\.$/, (m, a) => "sampai " + D(a) + " (diperpanjang setiap hari aplikasi dipakai). Token GitHub disimpan di server login, bukan di browser ini."],
  [/^Replace the whole price list with the (\d+) services from "Price List Twitter\.pdf"\? Services you added yourself will be removed\. Orders are not affected\.$/, "Ganti seluruh daftar harga dengan $1 layanan dari price list HQ, PRAXIS, dan TECHNO (12 November 2026)? Layanan yang Anda tambahkan sendiri akan terhapus. Order tidak terpengaruh."],
  [/^Down payment 100% = full payment upfront: .* the account is printed on the invoice\.( Fill in the bank account in Settings before choosing bank transfer\.)?$/, (m, b) =>
    "DP 100% = lunas di depan: satu Invoice, lalu satu Kuitansi setelah dibayar. Selain itu order mendapat Invoice DP, Kuitansi DP, Invoice Pelunasan, dan Kuitansi Pelunasan. Dengan QRIS, kode QR jadi halaman terpisah di samping tiap invoice; dengan transfer bank, rekening dicetak di invoice." + (b ? " Isi rekening bank di Pengaturan sebelum memilih transfer bank." : "")],
  [/^Down Payment \((\d+)%\)$/, "DP ($1%)"],
  [/^Customer name for order (.+)$/, "Nama pelanggan untuk order $1"], [/^Shown with order (.+) · this template has been edited\.$/, "Ditampilkan dengan order $1 · template ini sudah diubah."],
  [/^Last order -$/, "Order terakhir -"], [/^No customer · (.+)$/, "Tanpa pelanggan · $1"],
  [/^Could not save: (.*)$/, "Gagal menyimpan: $1"], [/^Error: (.*)$/, "Kesalahan: $1"], [/^Restore failed: (.*)$/, "Gagal memulihkan: $1"],
  [/^Some bundled data could not be loaded: (.*)$/, "Sebagian data bawaan gagal dimuat: $1"],
  /* with dates */
  [/^Received in (.+)$/, (m, a) => "Masuk " + D("1 " + a).slice(2)], [/^-?(\d+)% vs (.+)$/, (m, p, a) => m.replace(/ vs .+/, " dibanding " + D("1 " + a).slice(2))],
  [/^Last order (.+)$/, (m, a) => "Order terakhir " + D(a)], [/^Customer since (.+)$/, (m, a) => "Pelanggan sejak " + D(a)], [/^Due in (.+)$/, (m, a) => "Tenggat " + D(a)],
  [/^before (.+)$/, (m, a) => "sebelum " + D(a)], [/^Overdue · (.+)$/, (m, a) => "Lewat tenggat · " + D(a)], [/^Overdue: the due date was (.+)\.$/, (m, a) => "Lewat tenggat: tenggatnya " + D(a) + "."],
  [/^(.+), (\d+) orders? due$/, (m, a, c) => D(a) + ", " + c + " order jatuh tempo"], [/^Period: (.+?)( · internal only, never shown on customer documents)?$/, (m, a, b) => "Periode: " + D(a) + (b ? " · internal, tidak tampil di dokumen pelanggan" : "")],
  [/^The revision period ended on (.+)\. Paid changes can still be added\.$/, (m, a) => "Masa revisi berakhir " + D(a) + ". Perubahan berbayar masih bisa ditambahkan."],
  [/^The revision period ended on (.+)\. The order can be closed\.$/, (m, a) => "Masa revisi berakhir " + D(a) + ". Order bisa ditutup."],
  [/^Every payment received and every expense, in date order, with the running balance\. Period: (.+)\.$/, (m, a) => "Semua pembayaran masuk dan pengeluaran, urut tanggal, dengan saldo berjalan. Periode: " + D(a) + "."],
  [/^Cash basis: revenue counts when the payment is received\. Year (\d+)\.$/, "Basis kas: pendapatan dihitung saat pembayaran diterima. Tahun $1."],
  [/^(.+) to (.+) · (\d+) past orders without a recorded amount are left out of money figures$/, (m, a, b, c) => D(a) + " sampai " + D(b) + " · " + c + " order lama tanpa nominal tidak dihitung"]
];

function tr(s) {
  const core = s.trim(); if (!core || !/[A-Za-z]/.test(core)) return s;
  let out = T[core];
  if (out === undefined && SHORT[core] && core.length <= 9) out = SHORT[core];
  if (out === undefined) for (const [re, rep] of P) if (re.test(core)) { out = core.replace(re, rep); break; }
  if (out === undefined) { const d = D(core); if (d !== core) out = d; }
  if (out === undefined || out === core) return s;
  return s.replace(core, () => out);
}

const REGION = "#nota, .notaFit, .wa-view, .wa-chat, .wa-bubble, [data-notr]", SKIP = REGION + ", script, style, textarea, code, [contenteditable]";
const ATTRS = ["placeholder", "title", "aria-label"];
function skip(el) { return !el || el.closest(SKIP); }
function textNode(t) { if (skip(t.parentElement)) return; const v = tr(t.nodeValue); if (v !== t.nodeValue) t.nodeValue = v; }
function attrs(el) { if (!el || el.closest(REGION)) return; for (const a of ATTRS) { const v = el.getAttribute(a); if (v) { const w = tr(v); if (w !== v) el.setAttribute(a, w); } } }
function walk(root) {
  if (root.nodeType === 3) return textNode(root);
  if (root.nodeType !== 1 || root.closest(REGION)) return;
  attrs(root); root.querySelectorAll("[placeholder],[title],[aria-label]").forEach(attrs);
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let t; while ((t = w.nextNode())) textNode(t);
}
function start() {
  document.documentElement.lang = "id";
  walk(document.body);
  new MutationObserver(ms => { for (const m of ms) {
    if (m.type === "characterData") textNode(m.target);
    else if (m.type === "attributes") attrs(m.target);
    else m.addedNodes.forEach(walk);
  } }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ATTRS });
}
/* native dialogs */
for (const f of ["alert", "confirm", "prompt"]) { const o = window[f]; if (o) window[f] = (msg, ...r) => o.call(window, typeof msg === "string" ? tr(msg) : msg, ...r); }
window.trId = tr;
if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
})();
