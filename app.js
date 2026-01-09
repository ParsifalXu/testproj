// Firebase 配置
const firebaseConfig = {
    apiKey: "AIzaSyB8gU0s87tUCcY0E8nYhcEcMwRc4I_bFAs",
    authDomain: "firebasics-10689.firebaseapp.com",
    projectId: "firebasics-10689",
    storageBucket: "firebasics-10689.firebasestorage.app",
    messagingSenderId: "77759798794",
    appId: "1:77759798794:web:d08ea2041b8aa59ae5c9f3",
    measurementId: "G-76RYFPVZQC"
};

// 初始化 Firebase
firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();

// DOM 元素
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');
const mainContent = document.getElementById('main-content');

const loginEmail = document.getElementById('login-email');
const loginPassword = document.getElementById('login-password');
const loginBtn = document.getElementById('login-btn');

const registerEmail = document.getElementById('register-email');
const registerPassword = document.getElementById('register-password');
const registerBtn = document.getElementById('register-btn');

const showRegister = document.getElementById('show-register');
const showLogin = document.getElementById('show-login');
const logoutBtn = document.getElementById('logout-btn');

// 切换表单显示
showRegister.addEventListener('click', () => {
    loginForm.classList.add('hidden');
    registerForm.classList.remove('hidden');
    clearMessages();
});

showLogin.addEventListener('click', () => {
    registerForm.classList.add('hidden');
    loginForm.classList.remove('hidden');
    clearMessages();
});

// 注册功能
registerBtn.addEventListener('click', async () => {
    const email = registerEmail.value.trim();
    const password = registerPassword.value;

    if (!email || !password) {
        showMessage('请填写所有字段', 'error', registerForm);
        return;
    }

    if (password.length < 6) {
        showMessage('密码至少需要6位字符', 'error', registerForm);
        return;
    }

    try {
        showMessage('正在注册...', 'success', registerForm);
        await auth.createUserWithEmailAndPassword(email, password);
        showMessage('注册成功！', 'success', registerForm);
    } catch (error) {
        console.error('注册错误:', error);
        showMessage(getErrorMessage(error.code), 'error', registerForm);
    }
});

// 登录功能
loginBtn.addEventListener('click', async () => {
    const email = loginEmail.value.trim();
    const password = loginPassword.value;

    if (!email || !password) {
        showMessage('请填写所有字段', 'error', loginForm);
        return;
    }

    try {
        showMessage('正在登录...', 'success', loginForm);
        await auth.signInWithEmailAndPassword(email, password);
    } catch (error) {
        console.error('登录错误:', error);
        showMessage(getErrorMessage(error.code), 'error', loginForm);
    }
});

// 退出登录
logoutBtn.addEventListener('click', async () => {
    try {
        await auth.signOut();
    } catch (error) {
        console.error('退出登录错误:', error);
    }
});

// 监听认证状态变化
auth.onAuthStateChanged((user) => {
    if (user) {
        // 用户已登录
        loginForm.classList.add('hidden');
        registerForm.classList.add('hidden');
        mainContent.classList.remove('hidden');
        
        // 清空表单
        loginEmail.value = '';
        loginPassword.value = '';
        registerEmail.value = '';
        registerPassword.value = '';
    } else {
        // 用户未登录
        mainContent.classList.add('hidden');
        loginForm.classList.remove('hidden');
        registerForm.classList.add('hidden');
    }
});

// 显示消息
function showMessage(message, type, container) {
    // 移除之前的消息
    clearMessages();
    
    const messageDiv = document.createElement('div');
    messageDiv.className = type;
    messageDiv.textContent = message;
    
    // 插入到按钮之前
    const button = container.querySelector('button');
    container.insertBefore(messageDiv, button);
}

// 清除消息
function clearMessages() {
    const messages = document.querySelectorAll('.error, .success');
    messages.forEach(msg => msg.remove());
}

// 获取错误消息
function getErrorMessage(errorCode) {
    switch (errorCode) {
        case 'auth/email-already-in-use':
            return '该邮箱已被注册';
        case 'auth/weak-password':
            return '密码强度太弱';
        case 'auth/invalid-email':
            return '邮箱格式不正确';
        case 'auth/user-not-found':
            return '用户不存在';
        case 'auth/wrong-password':
            return '密码错误';
        case 'auth/too-many-requests':
            return '尝试次数过多，请稍后再试';
        case 'auth/network-request-failed':
            return '网络连接失败';
        default:
            return '操作失败，请重试';
    }
}

// 支持回车键提交
loginEmail.addEventListener('keypress', handleEnterKey);
loginPassword.addEventListener('keypress', handleEnterKey);
registerEmail.addEventListener('keypress', handleEnterKeyRegister);
registerPassword.addEventListener('keypress', handleEnterKeyRegister);

function handleEnterKey(e) {
    if (e.key === 'Enter') {
        loginBtn.click();
    }
}

function handleEnterKeyRegister(e) {
    if (e.key === 'Enter') {
        registerBtn.click();
    }
}