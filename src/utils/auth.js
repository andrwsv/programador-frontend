const USERS_KEY = 'ai_consultancy_users';
const SESSION_KEY = 'ai_consultancy_session';

// Password Policy: >= 8 chars, Uppercase, Lowercase, Number, NO Special Chars
const PASSWORD_REGEX = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{8,}$/;

export const validatePassword = (password) => {
    if (!PASSWORD_REGEX.test(password)) {
        return {
            valid: false,
            error: 'La contraseña debe tener al menos 8 caracteres, contener mayúsculas, minúsculas y números. No se permiten caracteres especiales.'
        };
    }
    return { valid: true };
};

export const register = (user) => {
    const users = getUsers();

    if (users.find(u => u.email === user.email)) {
        return { success: false, error: 'El correo electrónico ya está registrado' };
    }

    const passwordCheck = validatePassword(user.password);
    if (!passwordCheck.valid) {
        return { success: false, error: passwordCheck.error };
    }

    const newUser = {
        id: Date.now().toString(),
        name: user.name,
        email: user.email,
        password: user.password, // In a real app, hash this!
        createdAt: new Date().toISOString()
    };

    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));

    // Auto login after register
    localStorage.setItem(SESSION_KEY, JSON.stringify(newUser));
    return { success: true, user: newUser };
};

export const login = (email, password) => {
    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        localStorage.setItem(SESSION_KEY, JSON.stringify(user));
        return { success: true, user };
    }

    return { success: false, error: 'Correo electrónico o contraseña inválidos' };
};

export const logout = () => {
    localStorage.removeItem(SESSION_KEY);
};

export const isAuthenticated = () => {
    return !!localStorage.getItem(SESSION_KEY);
};

export const getCurrentUser = () => {
    const session = localStorage.getItem(SESSION_KEY);
    return session ? JSON.parse(session) : null;
};

const getUsers = () => {
    try {
        const users = localStorage.getItem(USERS_KEY);
        return users ? JSON.parse(users) : [];
    } catch (error) {
        return [];
    }
};
