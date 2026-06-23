#!/bin/bash
# =============================================================
# Al Nawaf Shipping System — Quick Start Script
# Designed & Developed by Shahd Abdulrahman & Lynn Zarifa
# =============================================================

echo ""
echo "🚛  شركة النواف للشحن البري"
echo "    Al Nawaf Land Shipping Management System"
echo "    Designed & Developed by Shahd Abdulrahman & Lynn Zarifa"
echo "============================================================"
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
  echo "❌ Node.js غير مثبت. يرجى تثبيته من https://nodejs.org"
  exit 1
fi

NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 16 ]; then
  echo "⚠️  يُنصح باستخدام Node.js v18 أو أحدث (الإصدار الحالي: $(node -v))"
fi

echo "✅ Node.js $(node -v) detected"
echo ""

# Install dependencies
echo "📦 تثبيت الحزم..."
echo "   → Root packages"
npm install --silent

echo "   → Server packages"
cd server && npm install --silent && cd ..

echo "   → Client packages"
cd client && npm install --silent && cd ..

echo ""
echo "✅ تم تثبيت جميع الحزم"
echo ""

# Check .env
if grep -q "your_secret_key_here" server/.env 2>/dev/null; then
  echo "⚠️  تحذير: يرجى تغيير JWT_SECRET في ملف server/.env قبل الإنتاج"
fi

echo "🚀 تشغيل المشروع..."
echo "   Frontend → http://localhost:3000"
echo "   Backend  → http://localhost:5000"
echo "   API Docs → http://localhost:5000/api/health"
echo ""
echo "   للإيقاف: اضغط Ctrl + C"
echo ""

npm run dev
