// 登录注册页面逻辑
document.addEventListener('DOMContentLoaded', () => {
    const loginPanel = document.getElementById('loginPanel');
    const registerPanel = document.getElementById('registerPanel');
    const loginTab = document.getElementById('loginTab');
    const registerTab = document.getElementById('registerTab');
    
    function showPanel(panel) {
        if (panel === 'login') {
            loginPanel.classList.add('active');
            registerPanel.classList.remove('active');
            loginTab.classList.add('active');
            registerTab.classList.remove('active');
        } else {
            registerPanel.classList.add('active');
            loginPanel.classList.remove('active');
            registerTab.classList.add('active');
            loginTab.classList.remove('active');
        }
    }
    
    loginTab.addEventListener('click', () => showPanel('login'));
    registerTab.addEventListener('click', () => showPanel('register'));
    
    // 登录表单
    const loginForm = document.getElementById('loginForm');
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('loginUsername').value.trim();
        const password = document.getElementById('loginPassword').value;
        const errorSpan = document.getElementById('loginError');
        
        if (!username || !password) {
            errorSpan.textContent = '请填写用户名和密码';
            return;
        }
        
        const result = loginUser(username, password);
        if (result.success) {
            window.location.href = 'index.html';
        } else {
            errorSpan.textContent = result.message;
        }
    });
    
    // 注册表单
    const registerForm = document.getElementById('registerForm');
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const username = document.getElementById('regUsername').value.trim();
        const password = document.getElementById('regPassword').value;
        const confirm = document.getElementById('regConfirm').value;
        const email = document.getElementById('regEmail').value.trim();
        const fullname = document.getElementById('regFullname').value.trim();
        const phone = document.getElementById('regPhone').value.trim();
        const errorSpan = document.getElementById('registerError');
        
        if (!username || !password) {
            errorSpan.textContent = '用户名和密码不能为空';
            return;
        }
        if (password !== confirm) {
            errorSpan.textContent = '两次密码输入不一致';
            return;
        }
        if (password.length < 3) {
            errorSpan.textContent = '密码长度至少3位';
            return;
        }
        
        const result = registerUser({ username, password, email, fullname, phone });
        if (result.success) {
            alert('注册成功，请登录');
            showPanel('login');
            document.getElementById('loginUsername').value = username;
            document.getElementById('loginPassword').value = '';
        } else {
            errorSpan.textContent = result.message;
        }
    });
});
