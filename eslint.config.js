import js from '@eslint/js';
import globals from 'globals';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import { defineConfig, globalIgnores } from 'eslint/config';

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    plugins: {
      react,
    },
    settings: {
      react: { version: 'detect' },
    },
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
    rules: {
      'react/jsx-uses-vars': 'error', // يخلي ESLint يعتبر استخدام الكومبوننت كـ JSX استخدام فعلي للمتغير

      // 🟡 تحذيرات خفيفة (أصفر) — حاجات عادية أثناء التطوير ومش بتكسر الكود
      'no-unused-vars': 'warn', // متغير أو import متعرف ولسه ما استخدمتوش
      'no-console': 'warn', // نسيت console.log في الكود
      'no-empty': 'warn', // بلوك فاضي زي if (...) {} أو catch {} لسه هتكمله
      'no-constant-condition': 'warn', // شرط ثابت زي if (true) أثناء التجربة
      'prefer-const': 'warn', // كتبت let لمتغير ما اتغيرتش قيمته
      'react-hooks/exhaustive-deps': 'warn', // dependency ناقصة في useEffect (مهمة، بس بتحتاج مرونة أحياناً)
      'react-refresh/only-export-components': 'warn', // صدّرت متغير أو constant جنب الكومبوننت

      // 🔴 أخطاء حقيقية (أحمر) — حاجات خطر أو بتبوظ منطق JS و React
      'no-undef': 'error', // بتستخدم متغير أو دالة مش متعرفة أصلاً (هيضرب ReferenceError)
      'no-dupe-keys': 'error', // كررت نفس الـ key مرتين في نفس الـ object
      'no-unreachable': 'error', // كود مكتوب بعد return ومش هيتنفذ أبداً
      eqeqeq: ['error', 'smart'], // إجبار استخدام === بدل == (إلا مع null) لتجنب كوارث الـ type coercion
      'react-hooks/rules-of-hooks': 'error', // استدعيت Hook جوه if أو loop أو دالة عادية (يكسر React)
    },
  },
]);
