from flask import Flask, request, jsonify, render_template, session, redirect, url_for
from flask_sqlalchemy import SQLAlchemy
from werkzeug.security import generate_password_hash, check_password_hash
from sqlalchemy import text
from werkzeug.utils import secure_filename
import requests
import os
import time
import random
from datetime import datetime

app = Flask(__name__)

# Konfigurasi Keamanan dan Database
app.secret_key = "kunci_rahasia_bintan_123"
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///destinasi_bintan.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

app.config['UPLOAD_FOLDER'] = os.path.join('static', 'uploads')
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

db = SQLAlchemy(app)
BESTTIME_API_KEY = "pri_c0ae46eee43449c6b75fb5f818d726f2"
api_cache = {}
CACHE_DURATION = 1800 

# ==========================================
# 1. MODEL DATABASE
# ==========================================
class User(db.Model):
    """Representasi tabel 'user' di SQLite untuk mengatur Autentikasi dan Hak Akses"""
    id = db.Column(db.Integer, primary_key=True)
    nama = db.Column(db.String(100), nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(200), nullable=False)
    role = db.Column(db.String(20), default='user', nullable=False) 

class Destinasi(db.Model):
    """Representasi tabel 'destinasi' di SQLite yang meyimpan titik koordinat serta atribut pariwisata"""
    id = db.Column(db.String(50), primary_key=True)
    nama = db.Column(db.String(100), nullable=False)
    lat = db.Column(db.Float, nullable=False)
    lng = db.Column(db.Float, nullable=False)
    harga = db.Column(db.Integer, nullable=False)
    kategori = db.Column(db.String(50), nullable=False)
    gambar = db.Column(db.String(500), nullable=True) # Kolom Gambar
    deskripsi = db.Column(db.Text, nullable=True) # Kolom Deskripsi

    def to_dict(self):
        """Mengonversi objek model Destinasi ke dalam bentuk Dictionary (JSON serializable)"""
        return {
            "id": self.id, "nama": self.nama, "lat": self.lat,
            "lng": self.lng, "harga": self.harga, "kategori": self.kategori,
            "gambar": self.gambar, "deskripsi": self.deskripsi
        }

class Event(db.Model):
    """Kalender kegiatan dan tanggal penting yang dapat dikelola melalui dasbor admin."""
    id = db.Column(db.Integer, primary_key=True)
    judul = db.Column(db.String(150), nullable=False)
    tanggal_mulai = db.Column(db.Date, nullable=False)
    tanggal_selesai = db.Column(db.Date, nullable=True)
    waktu_mulai = db.Column(db.Time, nullable=True)
    waktu_selesai = db.Column(db.Time, nullable=True)
    lokasi = db.Column(db.String(200), nullable=False)
    lat = db.Column(db.Float, nullable=True)
    lng = db.Column(db.Float, nullable=True)
    kategori = db.Column(db.String(50), nullable=True)
    deskripsi = db.Column(db.Text, nullable=True)
    gambar = db.Column(db.String(500), nullable=True)
    link_informasi = db.Column(db.String(500), nullable=True)
    status = db.Column(db.String(20), default='published', nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow, nullable=False)

    def to_dict(self):
        return {
            "id": self.id,
            "judul": self.judul,
            "tanggal_mulai": self.tanggal_mulai.isoformat(),
            "tanggal_selesai": self.tanggal_selesai.isoformat() if self.tanggal_selesai else None,
            "waktu_mulai": self.waktu_mulai.strftime("%H:%M") if self.waktu_mulai else None,
            "waktu_selesai": self.waktu_selesai.strftime("%H:%M") if self.waktu_selesai else None,
            "lokasi": self.lokasi,
            "lat": self.lat,
            "lng": self.lng,
            "kategori": self.kategori,
            "deskripsi": self.deskripsi,
            "gambar": self.gambar,
            "link_informasi": self.link_informasi,
            "status": self.status,
        }

class Itinerary(db.Model):
    """Tabel Penengah (Relational) antara User dan Destinasi untuk sistem Rencana Perjalanan(Itinerary)"""
    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    destinasi_id = db.Column(db.String(50), db.ForeignKey('destinasi.id'), nullable=False)
    destinasi = db.relationship('Destinasi', backref='itineraries')

def seed_data_awal():
    """Mengisi DB SQLite dengan data wisata awal & menyuntikkan akun Administrator bawaan"""
    if Destinasi.query.count() == 0:
        print("[Database] Memasukkan data awal wisata Bintan...")
        data_awal = [
            Destinasi(id="ven_1", nama="Pantai Trikora 1", lat=1.1350, lng=104.5800, harga=10000, kategori="pantai", gambar="https://images.unsplash.com/photo-1544644181-1484b3f8c8b4?w=600&auto=format&fit=crop"),
            Destinasi(id="ven_31", nama="Vihara Ksitigarbha (1000 Patung)", lat=0.9234, lng=104.4820, harga=30000, kategori="budaya", gambar="https://images.unsplash.com/photo-1548013146-72479768bada?w=600&auto=format&fit=crop"),
            Destinasi(id="ven_16", nama="Gurun Pasir Busung", lat=1.0538, lng=104.3093, harga=20000, kategori="alam", gambar="https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=600&auto=format&fit=crop")
        ]
        db.session.bulk_save_objects(data_awal)
        db.session.commit()

    if not User.query.filter_by(role='admin').first():
        print("[Database] Membuat akun Admin Utama...")
        admin_pw = generate_password_hash("admin123") 
        admin_user = User(nama="Administrator", email="admin@bintan.com", password_hash=admin_pw, role="admin")
        db.session.add(admin_user)
        db.session.commit()

with app.app_context():
    db.create_all()
    # Pengecekan Kolom Gambar (Migrasi Aman)
    try:
        db.session.execute(text("ALTER TABLE destinasi ADD COLUMN gambar VARCHAR(500)"))
        db.session.commit()
    except Exception:
        db.session.rollback()
        
    # Pengecekan Kolom Deskripsi (Migrasi Aman)
    try:
        db.session.execute(text("ALTER TABLE destinasi ADD COLUMN deskripsi TEXT"))
        db.session.commit()
    except Exception:
        db.session.rollback()
        
    seed_data_awal()


# ==========================================
# 2. FUNGSI API EXTERNAL
# ==========================================
def dapatkan_keramaian_live(nama_tempat, lat, lng):
    """Fungsi Penebak Keramaian Simulasi (Mock API). Memanfaatkan Dictionary RAM API Cache untuk ingatan Server"""
    sekarang = time.time()
    if nama_tempat in api_cache:
        if (sekarang - api_cache[nama_tempat]['timestamp']) < CACHE_DURATION:
            return api_cache[nama_tempat]['data']
            
    try:
        persen_acak = random.randint(5, 85)
        kategori_acak = "Sedang"
        if persen_acak < 20: kategori_acak = "Sangat Sepi"
        elif persen_acak > 50: kategori_acak = "Boleh Ramai"
        
        hasil = {"persen_angka": persen_acak, "status_label": kategori_acak, "is_simulated": True}
        api_cache[nama_tempat] = {"data": hasil, "timestamp": sekarang}
        return hasil
    except Exception:
        return {"persen_angka": 20, "status_label": "Sedang", "is_simulated": True}


# ==========================================
# 3. RUTE OTENTIKASI & APLIKASI UTAMA
# ==========================================
@app.route('/')
def home():
    """Halaman Peta (Home) Utama. Akses mutlak membutuhkan Auth Session yang aktif"""
    if 'user_id' not in session:
        return redirect(url_for('login_page'))
    user_aktif = User.query.get(session['user_id'])
    status_admin = (user_aktif.role == 'admin')
    return render_template('index.html', nama_user=user_aktif.nama, is_admin=status_admin)

@app.route('/login')
def login_page():
    """Merender Pintu Otentikasi. Mem-bypass proses ini jika Session User telah berjalan"""
    if 'user_id' in session:
        return redirect(url_for('home'))
    return render_template('login.html')

@app.route('/logout')
def logout():
    """Mencabut identitas variabel 'user_id' dari Session Global, Memaksa perpisahan/logout"""
    session.pop('user_id', None)
    return redirect(url_for('login_page'))

@app.route('/api/auth/register', methods=['POST'])
def register_user():
    """Proses pembuatan user. Hash kata sandi untuk keamanan dan mengawali sesi Auto Login sesudahnya"""
    data = request.json
    if User.query.filter_by(email=data.get('email')).first():
        return jsonify({"status": "error", "pesan": "Email sudah terdaftar!"}), 400
    hashed_pw = generate_password_hash(data.get('password'))
    pengguna_baru = User(nama=data.get('nama'), email=data.get('email'), password_hash=hashed_pw)
    db.session.add(pengguna_baru)
    db.session.commit()
    session['user_id'] = pengguna_baru.id
    return jsonify({"status": "sukses", "pesan": "Pendaftaran berhasil!"})

@app.route('/api/auth/login', methods=['POST'])
def login_user():
    """Verifikasi email ke database. Mengecek Kecocokan Hash dari library security dan memberikan Sesi Terenkripsi"""
    data = request.json
    user = User.query.filter_by(email=data.get('email')).first()
    if user and check_password_hash(user.password_hash, data.get('password')):
        session['user_id'] = user.id
        return jsonify({"status": "sukses", "pesan": "Login berhasil!"})
    return jsonify({"status": "error", "pesan": "Email atau kata sandi salah!"}), 401

@app.route('/api/auth/reset', methods=['POST'])
def reset_password():
    """Memperbarui nilai Kolom Hash di DB langsung dari Form Reset Password"""
    data = request.json
    user = User.query.filter_by(email=data.get('email')).first()
    if not user:
        return jsonify({"status": "error", "pesan": "Email tidak terdaftar di sistem!"}), 404
    user.password_hash = generate_password_hash(data.get('password'))
    db.session.commit()
    return jsonify({"status": "sukses", "pesan": "Kata sandi berhasil diubah! Silakan login."})

@app.route('/api/search', methods=['POST'])
def cari_destinasi():
    """Fungsi Core untuk Pencarian Destinasi. Melakukan Eksekusi berantai Filter ORM secara Dinamis dan Sisip Level Ramai/Sadar Cache"""
    data_filter = request.json
    req_kategori = data_filter.get('kategori')
    req_budget = int(data_filter.get('budget') or 9999999)
    req_keramaian = data_filter.get('keramaian')
    
    query = Destinasi.query
    if req_kategori != "semua": query = query.filter(Destinasi.kategori == req_kategori)
    query = query.filter(Destinasi.harga <= req_budget)
    destinasi_ditemukan = query.all()
    
    hasil_rekomendasi = []
    for dest in destinasi_ditemukan:
        data_keramaian = dapatkan_keramaian_live(dest.nama, dest.lat, dest.lng)
        if data_keramaian['status_label'] == req_keramaian:
            dest_dict = dest.to_dict() 
            dest_dict['keramaian'] = data_keramaian['status_label']
            info_teks = f"{data_keramaian['persen_angka']}% penuh saat ini"
            if data_keramaian.get('is_simulated', False): info_teks += " (Perkiraan)"
            dest_dict['info_live'] = info_teks
            hasil_rekomendasi.append(dest_dict)
            
    return jsonify({"status": "sukses", "jumlah_ditemukan": len(hasil_rekomendasi), "destinasi": hasil_rekomendasi})


# ==========================================
# 4. RUTE ITINERARY (RENCANA PERJALANAN)
# ==========================================
@app.route('/api/itinerary/add', methods=['POST'])
def add_to_itinerary():
    """Menyematkan relasi Destinasi ke tabel Itinerary beserta validasi untuk mencegah Entry ganda/Duplikat pada user yang sama"""
    if 'user_id' not in session: return jsonify({"status": "error", "pesan": "Silakan login terlebih dahulu"}), 401
    dest_id = request.json.get('destinasi_id')
    if Itinerary.query.filter_by(user_id=session['user_id'], destinasi_id=dest_id).first():
        return jsonify({"status": "error", "pesan": "Destinasi sudah ada di rencana Anda"}), 400
    db.session.add(Itinerary(user_id=session['user_id'], destinasi_id=dest_id))
    db.session.commit()
    return jsonify({"status": "sukses", "pesan": "Berhasil disimpan ke rencana!"})

@app.route('/api/itinerary/list', methods=['GET'])
def get_itinerary():
    """Membaca daftar rencana wisata spesifik milik pengguna berdasar sesinya secara relasional ke Atribut Titik dan Info Peta"""
    if 'user_id' not in session: return jsonify([])
    items = Itinerary.query.filter_by(user_id=session['user_id']).all()
    hasil = []
    for item in items:
        d = item.destinasi.to_dict()
        d['itinerary_id'] = item.id
        hasil.append(d)
    return jsonify(hasil)

@app.route('/api/itinerary/remove/<int:id>', methods=['DELETE'])
def remove_from_itinerary(id):
    """Menghapus Data Rekam yang tercatat di Rencana secara eksklusid. Verifikasi item mencegah user hapus id-list milik orang lain"""
    if 'user_id' not in session: return jsonify({"status": "error"}), 401
    item = Itinerary.query.get(id)
    if item and item.user_id == session['user_id']:
        db.session.delete(item)
        db.session.commit()
        return jsonify({"status": "sukses"})
    return jsonify({"status": "error"}), 404


# ==========================================
# 5. RUTE DASBOR ADMIN
# ==========================================
@app.route('/admin')
def admin_page():
    """Gatekeeper Layar Dasbor Admin (Middleware Validasi Otentikal). Memblokir user yang role-nya hanya 'user' biasa"""
    if 'user_id' not in session: return redirect(url_for('login_page'))
    user_aktif = User.query.get(session['user_id'])
    if user_aktif.role != 'admin': return redirect(url_for('home'))
    semua_destinasi = Destinasi.query.order_by(Destinasi.nama).all()
    semua_event = Event.query.order_by(Event.tanggal_mulai.asc(), Event.waktu_mulai.asc()).all()
    return render_template(
        'admin.html',
        nama_user=user_aktif.nama,
        destinasi=semua_destinasi,
        events=semua_event,
    )

@app.route('/api/admin/tambah', methods=['POST'])
def tambah_destinasi():
    """Endpoint pembuat objek wisata. Melayani tipe requests.form (Multipart/Data) guna mendukung secure Upload File dari OS"""
    if 'user_id' not in session or User.query.get(session['user_id']).role != 'admin': 
        return jsonify({"status": "error", "pesan": "Akses ditolak!"}), 403
    
    # Menggunakan request.form karena kita mengirim FormData, bukan JSON
    try:
        nama = request.form.get('nama')
        lat = float(request.form.get('lat'))
        lng = float(request.form.get('lng'))
        harga = int(request.form.get('harga'))
        kategori = request.form.get('kategori')
        gambar_url = request.form.get('gambar_url')
        deskripsi = request.form.get('deskripsi')
        
        # LOGIKA GAMBAR: Cek apakah ada file yang diunggah
        gambar_final = ""
        file_gambar = request.files.get('gambar_file')
        
        if file_gambar and file_gambar.filename != '':
            # Jika admin mengunggah file dari laptop
            filename = secure_filename(file_gambar.filename)
            unik_filename = f"{int(time.time())}_{filename}" # Biar nama file tidak bentrok
            filepath = os.path.join(app.config['UPLOAD_FOLDER'], unik_filename)
            file_gambar.save(filepath)
            gambar_final = f"/static/uploads/{unik_filename}" # Path lokal disimpan ke DB
        elif gambar_url and gambar_url.strip() != "":
            # Jika admin hanya memasukkan URL internet
            gambar_final = gambar_url

        destinasi_baru = Destinasi(
            id=f"ven_{int(time.time())}",
            nama=nama, lat=lat, lng=lng, harga=harga, kategori=kategori, gambar=gambar_final, deskripsi=deskripsi
        )
        db.session.add(destinasi_baru)
        db.session.commit()
        return jsonify({"status": "sukses", "pesan": f"{nama} berhasil ditambahkan!"})
    except Exception as e:
        return jsonify({"status": "error", "pesan": f"Gagal menambahkan: {str(e)}"}), 400


@app.route('/api/admin/edit/<dest_id>', methods=['PUT'])
def edit_destinasi(dest_id):
    """Mengupdate Entity Destinasi. Menangani mutasi file baru (penggantian gambar foto wisata) dan/atau perubahan data teks biasa"""
    if 'user_id' not in session or User.query.get(session['user_id']).role != 'admin': 
        return jsonify({"status": "error", "pesan": "Akses ditolak!"}), 403
        
    try:
        destinasi = Destinasi.query.get(dest_id)
        if not destinasi: return jsonify({"status": "error", "pesan": "Destinasi tidak ditemukan!"}), 404
            
        destinasi.nama = request.form.get('nama')
        destinasi.lat = float(request.form.get('lat'))
        destinasi.lng = float(request.form.get('lng'))
        destinasi.harga = int(request.form.get('harga'))
        destinasi.kategori = request.form.get('kategori')
        destinasi.deskripsi = request.form.get('deskripsi')
        
        gambar_url = request.form.get('gambar_url')
        file_gambar = request.files.get('gambar_file')
        
        # Cek apakah saat edit admin mengunggah file baru
        if file_gambar and file_gambar.filename != '':
            filename = secure_filename(file_gambar.filename)
            unik_filename = f"{int(time.time())}_{filename}"
            filepath = os.path.join(app.config['UPLOAD_FOLDER'], unik_filename)
            file_gambar.save(filepath)
            destinasi.gambar = f"/static/uploads/{unik_filename}"
        else:
            # Jika tidak unggah file, gunakan URL yang ada di kolom input
            destinasi.gambar = gambar_url
        
        db.session.commit()
        return jsonify({"status": "sukses", "pesan": f"Data {destinasi.nama} diperbarui!"})
    except Exception as e:
        return jsonify({"status": "error", "pesan": f"Gagal edit: {str(e)}"}), 400
    
@app.route('/api/admin/hapus/<dest_id>', methods=['DELETE'])
def hapus_destinasi(dest_id):
    """Perilaku DROP/Penghancuran Data Destinasi. Memilih taktik Cascade sederhana untuk menyapu bersih Itinerary terkait di ranah seluruh User"""
    if 'user_id' not in session: return jsonify({"status": "error"}), 403
    if User.query.get(session['user_id']).role != 'admin': return jsonify({"status": "error"}), 403
        
    destinasi = Destinasi.query.get(dest_id)
    if destinasi:
        # Hapus juga dari semua Itinerary jika ada pengguna yang merencanakan ke sini
        Itinerary.query.filter_by(destinasi_id=dest_id).delete()
        db.session.delete(destinasi)
        db.session.commit()
        return jsonify({"status": "sukses", "pesan": "Destinasi dan relasinya berhasil dihapus!"})
    return jsonify({"status": "error", "pesan": "Tidak ditemukan"}), 404


# ==========================================
# 6. KALENDER EVENT / TANGGAL PENTING
# ==========================================
def _admin_aktif():
    if 'user_id' not in session:
        return False
    user = db.session.get(User, session['user_id'])
    return bool(user and user.role == 'admin')


def _parse_tanggal(value, wajib=False):
    if not value:
        if wajib:
            raise ValueError("Tanggal mulai wajib diisi.")
        return None
    try:
        return datetime.strptime(value, "%Y-%m-%d").date()
    except ValueError as exc:
        raise ValueError("Format tanggal harus YYYY-MM-DD.") from exc


def _parse_waktu(value):
    if not value:
        return None
    try:
        return datetime.strptime(value, "%H:%M").time()
    except ValueError as exc:
        raise ValueError("Format waktu harus HH:MM.") from exc


def _parse_float_opsional(value):
    if value is None or str(value).strip() == "":
        return None
    return float(value)


def _simpan_gambar_event(gambar_sekarang=None):
    gambar_url = (request.form.get('gambar_url') or '').strip()
    file_gambar = request.files.get('gambar_file')

    if file_gambar and file_gambar.filename:
        filename = secure_filename(file_gambar.filename)
        unik_filename = f"event_{int(time.time())}_{filename}"
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], unik_filename)
        file_gambar.save(filepath)
        return f"/static/uploads/{unik_filename}"

    if gambar_url:
        return gambar_url

    return gambar_sekarang


def _isi_event_dari_form(event):
    event.judul = (request.form.get('judul') or '').strip()
    event.tanggal_mulai = _parse_tanggal(request.form.get('tanggal_mulai'), wajib=True)
    event.tanggal_selesai = _parse_tanggal(request.form.get('tanggal_selesai'))
    event.waktu_mulai = _parse_waktu(request.form.get('waktu_mulai'))
    event.waktu_selesai = _parse_waktu(request.form.get('waktu_selesai'))
    event.lokasi = (request.form.get('lokasi') or '').strip()
    event.lat = _parse_float_opsional(request.form.get('lat'))
    event.lng = _parse_float_opsional(request.form.get('lng'))
    event.kategori = (request.form.get('kategori') or 'Lainnya').strip()
    event.deskripsi = (request.form.get('deskripsi') or '').strip()
    event.link_informasi = (request.form.get('link_informasi') or '').strip()
    event.status = request.form.get('status') if request.form.get('status') in {'published', 'draft'} else 'published'
    event.gambar = _simpan_gambar_event(event.gambar)

    if not event.judul:
        raise ValueError("Judul event wajib diisi.")
    if not event.lokasi:
        raise ValueError("Lokasi event wajib diisi.")
    if event.tanggal_selesai and event.tanggal_selesai < event.tanggal_mulai:
        raise ValueError("Tanggal selesai tidak boleh lebih awal dari tanggal mulai.")
    if (event.lat is None) != (event.lng is None):
        raise ValueError("Latitude dan longitude harus diisi berpasangan.")


@app.route('/api/events', methods=['GET'])
def daftar_event_publik():
    """Mengirim event berstatus published untuk kalender pada halaman pengguna."""
    events = Event.query.filter_by(status='published').order_by(
        Event.tanggal_mulai.asc(),
        Event.waktu_mulai.asc(),
    ).all()
    return jsonify({
        "status": "sukses",
        "jumlah": len(events),
        "events": [event.to_dict() for event in events],
    })


@app.route('/api/events/<int:event_id>', methods=['GET'])
def detail_event_publik(event_id):
    event = db.session.get(Event, event_id)
    if not event or event.status != 'published':
        return jsonify({"status": "error", "pesan": "Event tidak ditemukan."}), 404
    return jsonify({"status": "sukses", "event": event.to_dict()})


@app.route('/api/admin/events', methods=['POST'])
def tambah_event():
    if not _admin_aktif():
        return jsonify({"status": "error", "pesan": "Akses ditolak!"}), 403

    try:
        event = Event()
        _isi_event_dari_form(event)
        db.session.add(event)
        db.session.commit()
        return jsonify({
            "status": "sukses",
            "pesan": f"Event {event.judul} berhasil ditambahkan!",
            "event": event.to_dict(),
        })
    except (ValueError, TypeError) as exc:
        db.session.rollback()
        return jsonify({"status": "error", "pesan": str(exc)}), 400
    except Exception as exc:
        db.session.rollback()
        return jsonify({"status": "error", "pesan": f"Gagal menambahkan event: {str(exc)}"}), 500


@app.route('/api/admin/events/<int:event_id>', methods=['PUT'])
def edit_event(event_id):
    if not _admin_aktif():
        return jsonify({"status": "error", "pesan": "Akses ditolak!"}), 403

    event = db.session.get(Event, event_id)
    if not event:
        return jsonify({"status": "error", "pesan": "Event tidak ditemukan."}), 404

    try:
        _isi_event_dari_form(event)
        db.session.commit()
        return jsonify({
            "status": "sukses",
            "pesan": f"Event {event.judul} berhasil diperbarui!",
            "event": event.to_dict(),
        })
    except (ValueError, TypeError) as exc:
        db.session.rollback()
        return jsonify({"status": "error", "pesan": str(exc)}), 400
    except Exception as exc:
        db.session.rollback()
        return jsonify({"status": "error", "pesan": f"Gagal memperbarui event: {str(exc)}"}), 500


@app.route('/api/admin/events/<int:event_id>', methods=['DELETE'])
def hapus_event(event_id):
    if not _admin_aktif():
        return jsonify({"status": "error", "pesan": "Akses ditolak!"}), 403

    event = db.session.get(Event, event_id)
    if not event:
        return jsonify({"status": "error", "pesan": "Event tidak ditemukan."}), 404

    db.session.delete(event)
    db.session.commit()
    return jsonify({"status": "sukses", "pesan": "Event berhasil dihapus."})

if __name__ == '__main__':
    app.run(debug=True, port=5000)