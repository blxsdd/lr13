# Лабораторна робота 13 — Login Page з Redux

Окремий React-проєкт. Відкрийте папку `redux-login` у VS Code (папку, де є package.json).

```bash
npm install
npm start
```

Відкрийте http://localhost:3000. Для збірки: `npm run build`.

## Перевірка
1. Початковий стан Redux: `user.user = null`, відображається Login.
2. Введіть вигадані дані: Name `Student`, Email `student@example.com`, Password `demo123`.
3. Натисніть Log in. Відображається `Welcome Student`, ім'я зчитується зі сховища через useSelector. Дія `user/login` відправлена через useDispatch.
4. Натисніть Logout. Дія `user/logout` повертає стан до null, знову відображається Login.
5. Для спостереження за діями і станом використовуйте Redux DevTools у браузері; для компонентів — React Developer Tools.

Це навчальна імітація входу: серверної авторизації немає. Пароль не записується у Redux, консоль чи локальне сховище, на відміну від прикладу методички. Використовуйте тільки тестові дані. При перезавантаженні сторінки стан очищується.
