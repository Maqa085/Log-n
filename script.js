// --- EMAILJS AYARLARI ---
const PUBLIC_KEY = "2MPF_Uu2YYx-iz59d"; 
const SERVICE_ID = "service_5996ggk";
const TEMPLATE_ID = "template_611v8fo";

emailjs.init(PUBLIC_KEY);

// Keçici yaddaş (Serverimiz olmadığı üçün məlumatları müvəqqəti bura yazırıq)
let generatedCode = null;
let tempUserData = {};

// Səhifə dəyişmə funksiyası
function switchPage(page) {
    document.getElementById('register-page').style.display = page === 'register' ? 'block' : 'none';
    document.getElementById('login-page').style.display = page === 'login' ? 'block' : 'none';
    document.getElementById('main-menu').style.display = page === 'main' ? 'block' : 'none';
    hideError();
}

// Animasiyalı Səhv Göstərmə Funksiyası
function showError(text) {
    const errorBox = document.getElementById('error-msg');
    const authBox = document.getElementById('auth-box');
    
    errorBox.innerText = text;
    errorBox.className = ""; // Gizliliyi qaldırır
    
    // Titrəmə animasiyasını aktiv etmək
    authBox.classList.add('shake');
    setTimeout(() => {
        authBox.classList.remove('shake');
    }, 400);
}

function hideError() {
    document.getElementById('error-msg').className = "error-hide";
}

// 1. KODU GÖNDƏRMƏK (Qeydiyyat addım 1)
function sendCode() {
    const email = document.getElementById('reg-email').value;
    const pass = document.getElementById('reg-pass').value;
    const passRep = document.getElementById('reg-pass-rep').value;

    if (!email || !pass || !passRep) {
        showError("Zəhmət olmasa bütün xanaları doldurun!");
        return;
    }
    if (pass !== passRep) {
        showError("Şifrələr bir-biri ilə üst-üstə düşmür!");
        return;
    }

    hideError();
    // 4 rəqəmli təsdiq kodu yaradırıq
    generatedCode = Math.floor(1000 + Math.random() * 9000).toString();
    
    // Məlumatları müvəqqəti saxlayaq
    tempUserData = { email, pass };

    // EmailJS ilə kodu göndəririk
    emailjs.send(SERVICE_ID, TEMPLATE_ID, {
        to_email: email,
        verification_code: generatedCode
    })
    .then(() => {
        alert("Təsdiq kodu Gmail ünvanınıza göndərildi!");
        document.getElementById('verification-section').style.display = 'block';
    })
    .catch((err) => {
        showError("Kod göndərilərkən xəta baş verdi. Ayarları yoxlayın.");
        console.error(err);
    });
}

// 2. KODU YOXLA VƏ QEYDİYYATI TAMAMLA (Qeydiyyat addım 2)
function verifyAndRegister() {
    const inputCode = document.getElementById('verify-code').value;

    if (inputCode === generatedCode) {
        // LocalStorage-ə yazırıq ki, login səhifəsində istifadə edə bilək
        localStorage.setItem('user_email', tempUserData.email);
        localStorage.setItem('user_pass', tempUserData.pass);
        
        alert("Qeydiyyat uğurludur! İndi daxil ola bilərsiniz.");
        switchPage('login');
    } else {
        showError("Daxil etdiyiniz kod yanlışdır!");
    }
}

// 3. LOGİN FUNKSİYASI
function loginUser() {
    const email = document.getElementById('login-email').value;
    const pass = document.getElementById('login-pass').value;

    const savedEmail = localStorage.getItem('user_email');
    const savedPass = localStorage.getItem('user_pass');

    if (email === savedEmail && pass === savedPass && email !== null) {
        hideError();
        document.getElementById('user-display').innerText = email;
        switchPage('main');
    } else {
        showError("Gmail və ya şifrə səhvdir!");
    }
}

// 4. ÇIXIŞ FUNKSİYASI
function logout() {
    switchPage('login');
          }
          
