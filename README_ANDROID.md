# 📱 Billetera Virtual - Android App

> Aplicación móvil de finanzas personales con arquitectura modular Clean Architecture + MVVM

## 🏗️ Arquitectura

**Clean Architecture por Features** con separación en 3 capas:

### 📦 Estructura de Capas

```
Feature (ej. transactions)
├── 📱 PRESENTATION   → UI (Jetpack Compose) + ViewModel
├── 💼 DOMAIN         → Lógica de negocio (Use Cases) + Modelos
└── 💾 DATA           → Repositorios + DataSources (API/Local)
```

### 🎯 Principios SOLID Aplicados

- ✅ **Single Responsibility**: Cada clase tiene una única responsabilidad
- ✅ **Open/Closed**: Abierto a extensión, cerrado a modificación
- ✅ **Liskov Substitution**: Interfaces en Domain, implementaciones en Data
- ✅ **Interface Segregation**: Repositorios específicos por feature
- ✅ **Dependency Inversion**: Domain no depende de capas externas

## 🛠️ Stack Tecnológico

| Categoría | Tecnología |
|-----------|-----------|
| **Lenguaje** | Kotlin |
| **UI** | Jetpack Compose |
| **Arquitectura** | MVVM + Clean Architecture |
| **Inyección de Dependencias** | Hilt (Dagger) |
| **Red** | Retrofit / Ktor |
| **Serialización** | Kotlinx Serialization |
| **Almacenamiento Local** | DataStore (Preferences) |
| **Async** | Coroutines + Flow |
| **Notificaciones** | Firebase Cloud Messaging (FCM) |
| **Gráficos** | MPAndroidChart / Compose Charts |
| **Testing** | JUnit, Mockk, Turbine |

## 🎨 Paleta de Colores

```kotlin
// core/theme/Color.kt
val Primary = Color(0xFF292B8E)     // Azul oscuro
val Success = Color(0xFF44BB74)     // Verde
val Warning = Color(0xFFFF6F00)     // Naranja
val Accent = Color(0xFFFFD900)      // Amarillo
val Background = Color(0xFFF8F9FA)  // Gris claro
```

## 📂 Módulos de la App

### 🔐 `auth` - Autenticación
- Login / Registro
- Onboarding
- Gestión de sesión con DataStore

### 💰 `transactions` - Transacciones ⭐
**Ejemplo completo de las 3 capas:**

#### Presentation
- `TransactionListScreen.kt` - Lista de ingresos/gastos
- `AddTransactionScreen.kt` - Formulario de nueva transacción
- `TransactionViewModel.kt` - State management con StateFlow

#### Domain
- `Transaction.kt` - Modelo de dominio puro
- `TransactionType.kt` - Enum (INGRESO, GASTO)
- `GetTransactionsUseCase.kt` - Obtiene transacciones
- `AddTransactionUseCase.kt` - Agrega transacción
- `CalculateBalanceUseCase.kt` - **Lógica de negocio**: `ingresos - gastos`

#### Data
- `TransactionRepositoryImpl.kt` - Implementa interface de Domain
- `TransactionDataSource.kt` - Llamadas a API REST
- `TransactionDto.kt` - Mapeo JSON ↔ Domain Model

### 📊 `debts` - Gestión de Deudas
- Registro de deudas a favor/en contra
- Recordatorios de pago

### 📈 `analytics` - Reportes y Gráficos
- Visualización de gastos por categoría
- Tendencias mensuales
- Balance histórico

## 🔧 Módulo `core` (Transversal)

### 🌐 `network`
- Configuración de Retrofit/Ktor
- Interceptors (Auth, Logging, Error)
- Manejo centralizado de errores

### 💾 `datastore`
- Persistencia de sesión de usuario
- Configuraciones de la app

### 🔔 `services`
- Firebase Cloud Messaging (FCM)
- Notificaciones push de recordatorios

### 🛠️ `utils`
- `CurrencyFormatter.kt` - Formateo de moneda
- `DateFormatter.kt` - Manejo de fechas
- `Validators.kt` - Validaciones de formularios
- `Constants.kt` - Constantes de la app

### 🎨 `theme`
- Sistema de diseño con Compose
- Colores, tipografía, shapes

## 🚀 Instalación

### 1. Crear estructura de carpetas

```bash
chmod +x setup-android-structure.sh
./setup-android-structure.sh
```

### 2. Configurar `build.gradle.kts` (app)

```kotlin
plugins {
    id("com.android.application")
    id("org.jetbrains.kotlin.android")
    id("com.google.dagger.hilt.android")
    id("kotlinx-serialization")
    id("com.google.gms.google-services") // Firebase
}

android {
    namespace = "com.billeteravirtual.app"
    compileSdk = 34

    defaultConfig {
        applicationId = "com.billeteravirtual.app"
        minSdk = 24
        targetSdk = 34
        versionCode = 1
        versionName = "1.0.0"
    }

    buildFeatures {
        compose = true
    }

    composeOptions {
        kotlinCompilerExtensionVersion = "1.5.8"
    }
}

dependencies {
    // Jetpack Compose
    implementation("androidx.compose.ui:ui:1.6.1")
    implementation("androidx.compose.material3:material3:1.2.0")
    implementation("androidx.compose.ui:ui-tooling-preview:1.6.1")
    implementation("androidx.activity:activity-compose:1.8.2")
    
    // Hilt (DI)
    implementation("com.google.dagger:hilt-android:2.50")
    kapt("com.google.dagger:hilt-compiler:2.50")
    
    // Retrofit (Networking)
    implementation("com.squareup.retrofit2:retrofit:2.9.0")
    implementation("com.squareup.retrofit2:converter-gson:2.9.0")
    
    // Kotlinx Serialization
    implementation("org.jetbrains.kotlinx:kotlinx-serialization-json:1.6.2")
    
    // DataStore
    implementation("androidx.datastore:datastore-preferences:1.0.0")
    
    // Coroutines
    implementation("org.jetbrains.kotlinx:kotlinx-coroutines-android:1.7.3")
    
    // Firebase
    implementation(platform("com.google.firebase:firebase-bom:32.7.0"))
    implementation("com.google.firebase:firebase-messaging")
    
    // Charts
    implementation("com.github.PhilJay:MPAndroidChart:v3.1.0")
}
```

### 3. Inicializar Hilt en `BilleteraApplication.kt`

```kotlin
@HiltAndroidApp
class BilleteraApplication : Application()
```

### 4. Configurar `AndroidManifest.xml`

```xml
<application
    android:name=".BilleteraApplication"
    android:allowBackup="true"
    android:theme="@style/Theme.BilleteraVirtual">
    
    <activity
        android:name=".MainActivity"
        android:exported="true"
        android:theme="@style/Theme.BilleteraVirtual">
        <intent-filter>
            <action android:name="android.intent.action.MAIN" />
            <category android:name="android.intent.category.LAUNCHER" />
        </intent-filter>
    </activity>
    
    <service
        android:name=".core.services.FirebaseMessagingService"
        android:exported="false">
        <intent-filter>
            <action android:name="com.google.firebase.MESSAGING_EVENT" />
        </intent-filter>
    </service>
</application>
```

## 💡 Ejemplo de Uso: TransactionViewModel

```kotlin
@HiltViewModel
class TransactionViewModel @Inject constructor(
    private val getTransactionsUseCase: GetTransactionsUseCase,
    private val addTransactionUseCase: AddTransactionUseCase,
    private val calculateBalanceUseCase: CalculateBalanceUseCase
) : ViewModel() {
    
    private val _transactions = MutableStateFlow<List<Transaction>>(emptyList())
    val transactions: StateFlow<List<Transaction>> = _transactions.asStateFlow()
    
    private val _balance = MutableStateFlow(0.0)
    val balance: StateFlow<Double> = _balance.asStateFlow()
    
    fun loadTransactions() {
        viewModelScope.launch {
            getTransactionsUseCase()
                .onSuccess { list ->
                    _transactions.value = list
                    _balance.value = calculateBalanceUseCase(list)
                }
        }
    }
}
```

## 🧪 Testing

### Tests Unitarios (Domain Layer)
```kotlin
class CalculateBalanceUseCaseTest {
    @Test
    fun `calculate balance with income and expenses`() {
        val transactions = listOf(
            Transaction(type = INGRESO, amount = 1000.0),
            Transaction(type = GASTO, amount = 300.0)
        )
        val balance = CalculateBalanceUseCase()(transactions)
        assertEquals(700.0, balance)
    }
}
```

## 📖 Convenciones de Código

### Nomenclatura
- **Clases**: PascalCase (`TransactionViewModel`)
- **Funciones**: camelCase (`loadTransactions()`)
- **Constantes**: UPPER_SNAKE_CASE (`API_BASE_URL`)

### Organización de Imports
1. Android imports
2. Third-party libraries
3. Internal app imports

## 🤝 Contribución

1. Crear nueva rama: `feature/nombre-feature`
2. Seguir arquitectura de 3 capas
3. Escribir tests para Use Cases
4. Actualizar README si es necesario

## 📄 Licencia

Copyright © 2026 Billetera Virtual. Todos los derechos reservados.

---

**Autor:** Equipo de Desarrollo Android  
**Versión:** 1.0.0  
**Última actualización:** 2026-04-25
