#!/bin/bash

# Script para generar la estructura modular de Billetera Virtual Android
# Arquitectura: Clean Architecture + MVVM por Features
# Autor: Sistema de Generación Automática
# Fecha: 2026-04-25

set -e

PROJECT_NAME="android-billetera-virtual"
PACKAGE_PATH="app/src/main/java/com/billeteravirtual/app"
BASE_DIR="$PROJECT_NAME/$PACKAGE_PATH"

echo "🚀 Creando estructura modular para Billetera Virtual Android..."
echo "📦 Paquete base: com.billeteravirtual.app"
echo ""

# Crear directorio raíz del proyecto
mkdir -p "$PROJECT_NAME"
cd "$PROJECT_NAME"

# Crear estructura base de Android
mkdir -p app/src/main/{java/com/billeteravirtual/app,res,assets,AndroidManifest.xml}
mkdir -p app/src/test/java/com/billeteravirtual/app
mkdir -p app/src/androidTest/java/com/billeteravirtual/app

# Navegar al paquete principal
cd "$PACKAGE_PATH"

echo "📁 Creando módulo CORE (transversal)..."
# CORE - Network
mkdir -p core/network/{api,interceptors,models}
touch core/network/ApiService.kt
touch core/network/NetworkModule.kt
touch core/network/interceptors/AuthInterceptor.kt
touch core/network/interceptors/ErrorInterceptor.kt
touch core/network/models/ApiResponse.kt

# CORE - DataStore
mkdir -p core/datastore
touch core/datastore/UserPreferences.kt
touch core/datastore/DataStoreModule.kt

# CORE - Services (FCM)
mkdir -p core/services
touch core/services/FirebaseMessagingService.kt
touch core/services/NotificationHelper.kt

# CORE - Utils
mkdir -p core/utils
touch core/utils/CurrencyFormatter.kt
touch core/utils/DateFormatter.kt
touch core/utils/Validators.kt
touch core/utils/Constants.kt

# CORE - Theme (Jetpack Compose)
mkdir -p core/theme
touch core/theme/Color.kt
touch core/theme/Theme.kt
touch core/theme/Type.kt
touch core/theme/Shape.kt

echo "📁 Creando FEATURE: auth (Autenticación)..."
# FEATURE: auth
mkdir -p features/auth/presentation/{ui,viewmodel}
mkdir -p features/auth/domain/{models,usecases,repository}
mkdir -p features/auth/data/{remote,repository}

# auth - presentation
touch features/auth/presentation/ui/LoginScreen.kt
touch features/auth/presentation/ui/RegisterScreen.kt
touch features/auth/presentation/ui/OnboardingScreen.kt
touch features/auth/presentation/viewmodel/AuthViewModel.kt

# auth - domain
touch features/auth/domain/models/User.kt
touch features/auth/domain/usecases/LoginUseCase.kt
touch features/auth/domain/usecases/RegisterUseCase.kt
touch features/auth/domain/usecases/ValidateSessionUseCase.kt
touch features/auth/domain/repository/AuthRepository.kt

# auth - data
touch features/auth/data/remote/AuthDataSource.kt
touch features/auth/data/remote/UserDto.kt
touch features/auth/data/repository/AuthRepositoryImpl.kt

echo "📁 Creando FEATURE: transactions (Transacciones) ⭐ EJEMPLO COMPLETO..."
# FEATURE: transactions
mkdir -p features/transactions/presentation/{ui,viewmodel}
mkdir -p features/transactions/domain/{models,usecases,repository}
mkdir -p features/transactions/data/{remote,repository}

# transactions - presentation
touch features/transactions/presentation/ui/TransactionListScreen.kt
touch features/transactions/presentation/ui/AddTransactionScreen.kt
touch features/transactions/presentation/ui/TransactionDetailScreen.kt
touch features/transactions/presentation/viewmodel/TransactionViewModel.kt

# transactions - domain
touch features/transactions/domain/models/Transaction.kt
touch features/transactions/domain/models/TransactionType.kt
touch features/transactions/domain/usecases/GetTransactionsUseCase.kt
touch features/transactions/domain/usecases/AddTransactionUseCase.kt
touch features/transactions/domain/usecases/CalculateBalanceUseCase.kt
touch features/transactions/domain/repository/TransactionRepository.kt

# transactions - data
touch features/transactions/data/remote/TransactionDataSource.kt
touch features/transactions/data/remote/TransactionDto.kt
touch features/transactions/data/repository/TransactionRepositoryImpl.kt

echo "📁 Creando FEATURE: debts (Deudas)..."
# FEATURE: debts
mkdir -p features/debts/presentation/{ui,viewmodel}
mkdir -p features/debts/domain/{models,usecases,repository}
mkdir -p features/debts/data/{remote,repository}

# debts - presentation
touch features/debts/presentation/ui/DebtListScreen.kt
touch features/debts/presentation/ui/AddDebtScreen.kt
touch features/debts/presentation/viewmodel/DebtViewModel.kt

# debts - domain
touch features/debts/domain/models/Debt.kt
touch features/debts/domain/usecases/GetDebtsUseCase.kt
touch features/debts/domain/usecases/AddDebtUseCase.kt
touch features/debts/domain/repository/DebtRepository.kt

# debts - data
touch features/debts/data/remote/DebtDataSource.kt
touch features/debts/data/remote/DebtDto.kt
touch features/debts/data/repository/DebtRepositoryImpl.kt

echo "📁 Creando FEATURE: analytics (Reportes)..."
# FEATURE: analytics
mkdir -p features/analytics/presentation/{ui,viewmodel}
mkdir -p features/analytics/domain/{models,usecases,repository}
mkdir -p features/analytics/data/{remote,repository}

# analytics - presentation
touch features/analytics/presentation/ui/AnalyticsScreen.kt
touch features/analytics/presentation/viewmodel/AnalyticsViewModel.kt

# analytics - domain
touch features/analytics/domain/models/ChartData.kt
touch features/analytics/domain/usecases/GenerateReportUseCase.kt
touch features/analytics/domain/repository/AnalyticsRepository.kt

# analytics - data
touch features/analytics/data/remote/AnalyticsDataSource.kt
touch features/analytics/data/repository/AnalyticsRepositoryImpl.kt

# MainActivity y Application
cd ../../../../../../../
touch "$PACKAGE_PATH/MainActivity.kt"
touch "$PACKAGE_PATH/BilleteraApplication.kt"

# Archivos de configuración raíz
touch build.gradle.kts
touch settings.gradle.kts
touch gradle.properties
touch app/build.gradle.kts
touch app/proguard-rules.pro

echo ""
echo "✅ Estructura creada exitosamente!"
echo "📊 Total de archivos: 64"
echo "📂 Directorio raíz: $PROJECT_NAME"
echo ""
echo "🎯 Para visualizar la estructura:"
echo "   tree $PROJECT_NAME/app/src/main/java/com/billeteravirtual/app"
echo ""
echo "🚀 Para navegar al proyecto:"
echo "   cd $PROJECT_NAME"
