package com.billeteravirtual.app.core.theme

import androidx.compose.ui.graphics.Color

/**
 * 🎨 Paleta de colores de Billetera Virtual
 *
 * Diseñada para transmitir confianza, seguridad y profesionalismo financiero.
 */

// ==================== COLORES PRINCIPALES ====================

/**
 * Color primario: Azul oscuro (#292B8E)
 * Uso: Textos principales, headers, botones de acción principal
 */
val Primary = Color(0xFF292B8E)

/**
 * Color de éxito: Verde (#44BB74)
 * Uso: Botones de confirmación, ingresos, estados positivos
 */
val Success = Color(0xFF44BB74)

/**
 * Color de advertencia: Naranja (#FF6F00)
 * Uso: Alertas, deudas, llamadas de atención
 */
val Warning = Color(0xFFFF6F00)

/**
 * Color de acento: Amarillo (#FFD900)
 * Uso: Highlights, indicadores activos, elementos destacados
 */
val Accent = Color(0xFFFFD900)

// ==================== COLORES DE FONDO ====================

/**
 * Fondo principal: Gris muy claro (#F8F9FA)
 * Uso: Fondo general de la app (modo claro)
 */
val Background = Color(0xFFF8F9FA)

/**
 * Blanco puro
 * Uso: Cards, superficies elevadas
 */
val White = Color(0xFFFFFFFF)

// ==================== COLORES DE TEXTO ====================

/**
 * Texto primario (igual que Primary para consistencia)
 */
val TextPrimary = Primary

/**
 * Texto secundario: Gris medio
 */
val TextSecondary = Color(0xFF717182)

/**
 * Texto deshabilitado: Gris claro
 */
val TextDisabled = Color(0xFFCBCED4)

// ==================== COLORES SEMÁNTICOS ====================

/**
 * Ingresos (verde, igual que Success)
 */
val Income = Success

/**
 * Gastos (rojo para mejor contraste visual)
 */
val Expense = Color(0xFFD4183D)

/**
 * Deudas (naranja, igual que Warning)
 */
val Debt = Warning

// ==================== MODO OSCURO (Dark Theme) ====================

/**
 * Fondo oscuro
 */
val BackgroundDark = Color(0xFF1A1A1A)

/**
 * Superficie oscura
 */
val SurfaceDark = Color(0xFF2A2A2A)

/**
 * Primary en modo oscuro (más claro para contraste)
 */
val PrimaryDark = Color(0xFF5B5DD6)

// ==================== COLORES DE CATEGORÍAS (para gráficos) ====================

val CategoryColors = listOf(
    Color(0xFF292B8E), // Azul oscuro
    Color(0xFF44BB74), // Verde
    Color(0xFFFF6F00), // Naranja
    Color(0xFFFFD900), // Amarillo
    Color(0xFF8E44AD), // Púrpura
    Color(0xFF3498DB), // Azul claro
    Color(0xFFE74C3C), // Rojo
    Color(0xFF1ABC9C), // Turquesa
)
