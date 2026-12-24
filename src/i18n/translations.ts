import { Language } from '../types';

export interface TranslationDictionary {
  page_title: string;
  brand_name: string;

  // Navigation
  nav_map: string;
  nav_practice: string;
  nav_smart: string;
  nav_stats: string;

  // Language & Keyboard Switchers (Independent!)
  aria_lang_selection: string;
  aria_switch_en: string;
  aria_switch_es: string;
  kb_layout_short_latam: string;
  kb_layout_short_spain: string;
  kb_layout_short_us: string;
  kb_layout_name_latam: string;
  kb_layout_name_spain: string;
  kb_layout_name_us: string;
  accents_toggle_title: string;
  aria_open_settings: string;

  // Zoo Character Selector
  zoo_selector_title: string;
  zoo_selector_subtitle: string;
  zoo_unlocked_badge: string;
  zoo_world_short: string;
  zoo_new_animal_toast: string;

  // Overworld Map
  map_aria_label: string;
  map_svg_aria: string;
  map_stages_cleared: string;
  map_golden_stars: string;
  map_coins_earned: string;
  map_star_island_title: string;
  map_star_island_sub: string;
  map_legend_clear_text: string;
  map_legend_beat_timer: string;
  map_legend_boss: string;
  map_hint_move: string;
  map_hint_play: string;
  map_stage_prefix: string;
  map_goal_accuracy: string;
  map_goal_time_trial: string;
  map_goal_boss: string;
  map_new_keys: string;
  map_for_two_stars: string;
  map_best_record: string;
  map_btn_play: string;
  map_btn_replay: string;
  map_btn_locked: string;
  map_btn_star_island: string;
  map_world: string;
  map_worlds_aria: string;
  map_prev_world: string;
  map_next_world: string;
  map_world_locked: string;
  map_reward_next: string;
  map_reward_secret: string;
  map_reward_done: string;
  zoo_secret_name: string;
  zoo_editor_link: string;
  zoo_editor_locked: string;

  // Explanation before each stage
  intro_new_keys: string;
  intro_review_keys: string;
  intro_practice_keys: string;
  intro_goal_accuracy: string;
  intro_goal_time: string;
  intro_play: string;
  intro_back_map: string;
  intro_reopen_btn: string;

  // Typing Arena
  arena_back_map: string;
  arena_beat_timer_badge: string;
  arena_smart_title: string;
  arena_practice_quotes: string;
  arena_practice_words25: string;
  arena_practice_timer35: string;
  arena_practice_code: string;
  arena_toggle_keyboard: string;
  arena_toggle_hands: string;
  metric_wpm: string;
  metric_accuracy: string;
  metric_time: string;
  metric_countdown: string;
  metric_level: string;
  arena_caps_lock: string;
  sr_type_prompt: string;
  btn_restart: string;
  btn_new_text: string;
  btn_world_map: string;

  // Visual Keyboard & Finger Guide
  kb_target_finger: string;
  kb_combo_hint: string;
  kb_hand_left: string;
  kb_hand_right: string;
  kb_space_label: string;

  // Stage Results
  res_stage_cleared: string;
  res_timeout: string;
  res_low_accuracy: string;
  res_speed: string;
  res_accuracy: string;
  btn_next_stage: string;
  btn_try_again: string;
  btn_back_to_map: string;

  // Stats View
  stats_best_speed: string;
  stats_level_prefix: string;
  stats_avg_accuracy: string;
  stats_sessions_recorded: string;
  stats_daily_goal: string;
  stats_days: string;
  stats_min_today: string;
  stats_weak_keys_title: string;
  stats_weak_keys_sub: string;
  stats_btn_practice_weak: string;
  stats_weak_empty: string;
  stats_acc_short: string;
  stats_achievements_title: string;
  stats_recent_history: string;
  stats_history_empty: string;
  stats_col_stage: string;
  stats_col_result: string;
  stats_col_time: string;
  stats_fail_timeout: string;
  stats_fail_accuracy: string;

  // Settings Modal
  settings_title: string;
  profile_title: string;
  settings_close_aria: string;
  settings_ui_idiom: string;
  settings_ui_idiom_note: string;
  settings_kb_layout: string;
  settings_kb_layout_note: string;
  settings_practice_lang: string;
  settings_animal_label: string;
  settings_sound: string;
  settings_theme: string;
  settings_theme_light: string;
  settings_theme_dark: string;
  settings_accents: string;
  settings_sound_mech: string;
  settings_sound_retro: string;
  settings_sound_soft: string;
  settings_sound_off: string;
  settings_auto_tutorial: string;
  settings_auto_tutorial_note: string;
  settings_sandbox: string;
  settings_sandbox_note: string;
  settings_sandbox_warning: string;
  settings_reset_btn: string;
  settings_reset_confirm: string;
  account_title: string;
  account_guest: string;
  account_guest_sub: string;
  account_signed_sub: string;
  account_sign_in: string;
  account_sign_out: string;
  account_not_enabled: string;
  account_sign_in_note: string;
  account_welcome: string;
  account_signed_out: string;
  account_gone: string;
  account_sync_error: string;
  account_sign_in_error: string;
  account_sign_out_error: string;
  account_open_aria: string;
  settings_reset_yes: string;
  settings_reset_cancel: string;

  // Achievement Toast
  toast_unlocked: string;
}

export const I18N: Record<Language, TranslationDictionary> = {
  en: {
    page_title: 'Typing Zoo — Zoo Habitats Touch Typing',
    brand_name: 'Typing Zoo',

    nav_map: 'Habitat Map',
    nav_practice: 'Practice',
    nav_smart: 'Weak Keys',
    nav_stats: 'Stats',

    aria_lang_selection: 'Page language selection (independent of keyboard layout)',
    aria_switch_en: 'Switch page language to English',
    aria_switch_es: 'Switch page language to Spanish',
    kb_layout_short_latam: 'ES-LatAm',
    kb_layout_short_spain: 'ES-Spain',
    kb_layout_short_us: 'EN-US',
    kb_layout_name_latam: 'Spanish (Latin America — Ñ, ´ next to P)',
    kb_layout_name_spain: 'Spanish (Spain — Ñ, ´ next to Ñ)',
    kb_layout_name_us: 'English (US QWERTY — ; next to L)',
    accents_toggle_title: 'Toggle written accents in optional exercises',
    aria_open_settings: 'Settings: language, sound and theme',

    zoo_selector_title: 'Zoo Companions',
    zoo_selector_subtitle: 'Pass all levels in a habitat world to unlock the next biome & animal!',
    zoo_unlocked_badge: 'Unlocked',
    zoo_world_short: 'Habitat',
    zoo_new_animal_toast: 'NEW BIOME & ANIMAL UNLOCKED!',

    map_aria_label: 'Zoo Habitats Map',
    map_svg_aria: 'Interactive 2D zoo habitats world map',
    map_stages_cleared: 'Stages cleared',
    map_golden_stars: 'Golden stars',
    map_coins_earned: 'Coins earned',
    map_star_island_title: 'SANCTUARY ISLAND',
    map_star_island_sub: 'Weak Keys Training',
    map_legend_clear_text: 'Clear Text',
    map_legend_beat_timer: 'Beat Timer',
    map_legend_boss: 'Habitat Guardian',
    map_hint_move: 'move',
    map_hint_play: 'play',
    map_stage_prefix: 'STAGE',
    map_goal_accuracy: 'Goal: Accuracy ≥',
    map_goal_time_trial: 'Time Trial: beat',
    map_goal_boss: 'Guardian Time Trial',
    map_new_keys: 'New keys:',
    map_for_two_stars: 'WPM for ★★',
    map_best_record: 'Best:',
    map_btn_play: 'Play Stage!',
    map_btn_replay: 'Replay Stage',
    map_btn_locked: 'Clear previous stage first',
    map_btn_star_island: 'Sanctuary Island (Weak Keys)',
    map_world: 'World',
    map_worlds_aria: 'Zoo worlds',
    map_prev_world: 'Previous world',
    map_next_world: 'Next world',
    map_world_locked: 'Clear the world before this one to come in',
    map_reward_next: 'Unlocks',
    map_reward_secret: 'A secret...',
    map_reward_done: 'You finished the zoo!',
    zoo_secret_name: '???',
    zoo_editor_link: 'Sprite workshop',
    zoo_editor_locked: 'The sprite workshop is an achievement: get 3 stars on every stage to open it',

    intro_new_keys: 'New keys',
    intro_review_keys: 'You also review',
    intro_practice_keys: 'Keys you practice',
    intro_goal_accuracy: 'Minimum accuracy: {n}%',
    intro_goal_time: 'Time limit: {n} s',
    intro_play: 'Play',
    intro_back_map: 'Back to map',
    intro_reopen_btn: 'About This Stage',

    arena_back_map: 'Map',
    arena_beat_timer_badge: 'Beat the Timer!',
    arena_smart_title: 'Adaptive Weak-Key Drill:',
    arena_practice_quotes: 'Sentences & Quotes',
    arena_practice_words25: '25 Words',
    arena_practice_timer35: 'Beat 35s Timer',
    arena_practice_code: 'Code TS/JS',
    arena_toggle_keyboard: 'Keyboard',
    arena_toggle_hands: 'Hands',
    metric_wpm: 'WPM',
    metric_accuracy: 'ACCURACY',
    metric_time: 'TIME',
    metric_countdown: 'COUNTDOWN',
    metric_level: 'LEVEL',
    arena_caps_lock: 'Caps Lock is on. Your letters still count, but turn it off.',
    sr_type_prompt: 'Type the displayed text',
    btn_restart: 'Restart',
    btn_new_text: 'New text',
    btn_world_map: 'Habitat Map',

    kb_target_finger: 'Recommended finger:',
    kb_combo_hint: 'Key combo:',
    kb_hand_left: 'LEFT',
    kb_hand_right: 'RIGHT',
    kb_space_label: 'Space',

    res_stage_cleared: 'Stage Cleared!',
    res_timeout: "Time's Up! The countdown reached 00:00",
    res_low_accuracy: 'Accuracy below minimum target',
    res_speed: 'Speed',
    res_accuracy: 'Accuracy',
    btn_next_stage: 'Next Stage',
    btn_try_again: 'Try Again',
    btn_back_to_map: 'Back to Map',

    stats_best_speed: 'Best Speed',
    stats_level_prefix: 'Level',
    stats_avg_accuracy: 'Average Accuracy',
    stats_sessions_recorded: 'sessions recorded',
    stats_daily_goal: 'Daily Goal & Streak',
    stats_days: 'days',
    stats_min_today: 'min today',
    stats_weak_keys_title: 'Your Weakest Keys (Personalized)',
    stats_weak_keys_sub: 'Computed from your per-key error rate and finger response latency',
    stats_btn_practice_weak: 'Practice Weak Keys',
    stats_weak_empty: 'Complete a couple of stages to unlock your personalized key map!',
    stats_acc_short: 'Acc:',
    stats_achievements_title: 'Achievements & Badges',
    stats_recent_history: 'Recent Sessions',
    stats_history_empty: 'No sessions recorded yet.',
    stats_col_stage: 'Stage / Mode',
    stats_col_result: 'Result',
    stats_col_time: 'Time',
    stats_fail_timeout: 'Timeout',
    stats_fail_accuracy: 'Accuracy',

    settings_title: 'Settings',
    profile_title: 'Profile & Account',
    settings_close_aria: 'Close settings',
    settings_ui_idiom: 'Page Idiom (UI & Tutorials Language)',
    settings_ui_idiom_note: 'Changes interface and tutorial explanations without altering your keyboard layout.',
    settings_kb_layout: 'Physical Keyboard Distribution',
    settings_kb_layout_note: 'Adapts finger guides, home-row keys (Ñ vs ;), and dead-key accents to your real hardware.',
    settings_practice_lang: 'Word & Sentence Language (for Text Drills)',
    settings_animal_label: 'Active Zoo Companion',
    settings_sound: 'Keystroke Sound',
    settings_theme: 'Theme',
    settings_theme_light: 'Light',
    settings_theme_dark: 'Dark',
    settings_accents: 'Written accents',
    settings_sound_mech: 'Mechanical Switch',
    settings_sound_retro: '8-Bit Arcade',
    settings_sound_soft: 'Soft Cushion',
    settings_sound_off: 'Muted',
    settings_auto_tutorial: 'Explain Each Stage Before Playing',
    settings_auto_tutorial_note: 'Shows what the stage is about and its keys every time you enter it.',
    settings_sandbox: 'Sandbox Mode (Unlock everything)',
    settings_sandbox_note: 'Open every world, stage and animal right away, and the sprite editor too.',
    settings_sandbox_warning: 'While it is on, nothing you play is saved: no stages, stars, XP, coins or stats.',
    settings_reset_btn: 'Reset all saved progress',
    settings_reset_confirm: 'Are you sure?',
    account_title: 'Account',
    account_guest: 'Guest',
    account_guest_sub: 'Your progress is saved only on this device.',
    account_signed_sub: 'Your progress is saved to your account and follows you to any device.',
    account_sign_in: 'Sign in with Google',
    account_sign_out: 'Sign out',
    account_not_enabled: 'Accounts are not enabled on this site yet. In the meantime, your progress is saved on this device.',
    account_sign_in_note: 'Sign in to save your progress in the cloud. What you have already played here is added to your account.',
    account_welcome: 'Hi, {name}. Your progress is now saved to your account.',
    account_signed_out: 'Signed out. This device is back in guest mode.',
    account_gone: 'This account was deleted. This device is back in guest mode.',
    account_sync_error: 'Your account could not be synced. Your progress is still on this device.',
    account_sign_in_error: 'Could not sign in.',
    account_sign_out_error: 'You are still signed in: your latest progress could not be saved. Check your connection and try again.',
    account_open_aria: 'Profile and account',
    settings_reset_yes: 'Yes, reset everything',
    settings_reset_cancel: 'Cancel',

    toast_unlocked: 'ACHIEVEMENT UNLOCKED!',
  },

  es: {
    page_title: 'Typing Zoo — Mecanografía en Hábitats del Zoo',
    brand_name: 'Typing Zoo',

    nav_map: 'Mapa del Zoo',
    nav_practice: 'Practicar teclado',
    nav_smart: 'Teclas débiles',
    nav_stats: 'Estadísticas',

    aria_lang_selection: 'Selección de idioma de la página (independiente del teclado)',
    aria_switch_en: 'Cambiar idioma de la página a Inglés',
    aria_switch_es: 'Cambiar idioma de la página a Español',
    kb_layout_short_latam: 'ES-LatAm',
    kb_layout_short_spain: 'ES-España',
    kb_layout_short_us: 'EN-US',
    kb_layout_name_latam: 'Español (Latinoamérica — Ñ, ´ junto a P)',
    kb_layout_name_spain: 'Español (España — Ñ, ´ junto a Ñ)',
    kb_layout_name_us: 'Inglés (US QWERTY — ; junto a L)',
    accents_toggle_title: 'Alternar tildes en los ejercicios opcionales',
    aria_open_settings: 'Ajustes: idioma, sonido y tema',

    zoo_selector_title: 'Compañeros del Zoo',
    zoo_selector_subtitle: '¡Supera todos los niveles de un mundo para desbloquear el siguiente bioma y su animal!',
    zoo_unlocked_badge: 'Desbloqueados',
    zoo_world_short: 'Hábitat',
    zoo_new_animal_toast: '¡NUEVO BIOMA Y ANIMAL DESBLOQUEADO!',

    map_aria_label: 'Mapa de Hábitats del Zoo',
    map_svg_aria: 'Mapa interactivo 2D de hábitats naturales',
    map_stages_cleared: 'Niveles superados',
    map_golden_stars: 'Estrellas doradas',
    map_coins_earned: 'Monedas ganadas',
    map_star_island_title: 'ISLA SANTUARIO',
    map_star_island_sub: 'Teclas Débiles',
    map_legend_clear_text: 'Superar Texto',
    map_legend_beat_timer: 'Contrarreloj',
    map_legend_boss: 'Guardián del Hábitat',
    map_hint_move: 'moverse',
    map_hint_play: 'jugar',
    map_stage_prefix: 'NIVEL',
    map_goal_accuracy: 'Meta: Precisión ≥',
    map_goal_time_trial: 'Contrarreloj: vence antes de',
    map_goal_boss: 'Guardián Contrarreloj',
    map_new_keys: 'Teclas nuevas:',
    map_for_two_stars: 'PPM para ★★',
    map_best_record: 'Récord:',
    map_btn_play: '¡Jugar Nivel!',
    map_btn_replay: 'Repetir Nivel',
    map_btn_locked: 'Supera el nivel anterior',
    map_btn_star_island: 'Isla Santuario (Teclas Débiles)',
    map_world: 'Mundo',
    map_worlds_aria: 'Mundos del zoo',
    map_prev_world: 'Mundo anterior',
    map_next_world: 'Mundo siguiente',
    map_world_locked: 'Supera el mundo anterior para entrar',
    map_reward_next: 'Desbloquea',
    map_reward_secret: 'Un secreto...',
    map_reward_done: '¡Terminaste el zoo!',
    zoo_secret_name: '???',
    zoo_editor_link: 'Taller de sprites',
    zoo_editor_locked: 'El taller de sprites es un logro: consigue 3 estrellas en todos los niveles para abrirlo',

    intro_new_keys: 'Teclas nuevas',
    intro_review_keys: 'También repasas',
    intro_practice_keys: 'Teclas que practicas',
    intro_goal_accuracy: 'Precisión mínima: {n}%',
    intro_goal_time: 'Tiempo límite: {n} s',
    intro_play: 'Jugar',
    intro_back_map: 'Volver al mapa',
    intro_reopen_btn: 'Explicación del Nivel',

    arena_back_map: 'Mapa',
    arena_beat_timer_badge: '¡Vence al reloj!',
    arena_smart_title: 'Entrenamiento Adaptativo:',
    arena_practice_quotes: 'Frases y Textos',
    arena_practice_words25: '25 Palabras',
    arena_practice_timer35: 'Contrarreloj 35s',
    arena_practice_code: 'Código TS/JS',
    arena_toggle_keyboard: 'Teclado',
    arena_toggle_hands: 'Manos',
    metric_wpm: 'PPM',
    metric_accuracy: 'PRECISIÓN',
    metric_time: 'TIEMPO',
    metric_countdown: 'CONTRARRELOJ',
    metric_level: 'NIVEL',
    arena_caps_lock: 'Tienes Bloq Mayús activado. Tus letras cuentan igual, pero apágalo.',
    sr_type_prompt: 'Escribe el texto mostrado',
    btn_restart: 'Reiniciar',
    btn_new_text: 'Nuevo texto',
    btn_world_map: 'Mapa del Zoo',

    kb_target_finger: 'Dedo recomendado:',
    kb_combo_hint: 'Combinación:',
    kb_hand_left: 'IZQ',
    kb_hand_right: 'DER',
    kb_space_label: 'Espacio',

    res_stage_cleared: '¡Nivel Superado!',
    res_timeout: '¡Tiempo Agotado! El reloj llegó a 00:00',
    res_low_accuracy: 'Precisión por debajo del mínimo',
    res_speed: 'Velocidad',
    res_accuracy: 'Precisión',
    btn_next_stage: 'Siguiente Nivel',
    btn_try_again: 'Intentar de nuevo',
    btn_back_to_map: 'Volver al Mapa',

    stats_best_speed: 'Mejor Velocidad',
    stats_level_prefix: 'Nivel',
    stats_avg_accuracy: 'Precisión Media',
    stats_sessions_recorded: 'sesiones completadas',
    stats_daily_goal: 'Meta Diaria y Racha',
    stats_days: 'días',
    stats_min_today: 'min hoy',
    stats_weak_keys_title: 'Teclas a Reforzar (Personalizado)',
    stats_weak_keys_sub: 'Calculado según tu tasa de error y tiempo de respuesta por tecla',
    stats_btn_practice_weak: 'Entrenar Ahora',
    stats_weak_empty: '¡Juega un par de niveles para descubrir tu mapa personalizado de teclas!',
    stats_acc_short: 'Precisión:',
    stats_achievements_title: 'Logros y Medallas',
    stats_recent_history: 'Historial Reciente',
    stats_history_empty: 'Aún no hay partidas registradas.',
    stats_col_stage: 'Nivel / Modo',
    stats_col_result: 'Resultado',
    stats_col_time: 'Tiempo',
    stats_fail_timeout: 'Tiempo',
    stats_fail_accuracy: 'Precisión',

    settings_title: 'Ajustes',
    profile_title: 'Perfil y Cuenta',
    settings_close_aria: 'Cerrar configuración',
    settings_ui_idiom: 'Idioma de la Página (Interfaz y Tutoriales)',
    settings_ui_idiom_note: 'Cambia los menús y explicaciones sin alterar la distribución de tu teclado.',
    settings_kb_layout: 'Distribución de tu Teclado Físico',
    settings_kb_layout_note: 'Adapta la guía de dedos, fila base (Ñ vs ;) y tildes a tu teclado real.',
    settings_practice_lang: 'Idioma de Palabras y Textos de Práctica',
    settings_animal_label: 'Compañero Activo del Zoo',
    settings_sound: 'Sonido de Teclas',
    settings_theme: 'Tema',
    settings_theme_light: 'Claro',
    settings_theme_dark: 'Oscuro',
    settings_accents: 'Tildes',
    settings_sound_mech: 'Switch Mecánico',
    settings_sound_retro: 'Arcade 8-Bits',
    settings_sound_soft: 'Suave',
    settings_sound_off: 'Silencio',
    settings_auto_tutorial: 'Explicar Cada Nivel Antes de Jugar',
    settings_auto_tutorial_note: 'Muestra de qué trata el nivel y sus teclas cada vez que entras.',
    settings_sandbox: 'Modo Exploración Libre (Desbloquear todo)',
    settings_sandbox_note: 'Abre de una vez todos los mundos, niveles y animales, y también el editor de sprites.',
    settings_sandbox_warning: 'Mientras esté activo, no se guarda nada de lo que juegues: ni niveles, ni estrellas, XP, monedas o estadísticas.',
    settings_reset_btn: 'Borrar progreso guardado',
    settings_reset_confirm: '¿Seguro?',
    account_title: 'Cuenta',
    account_guest: 'Invitado',
    account_guest_sub: 'Tu progreso se guarda solo en este dispositivo.',
    account_signed_sub: 'Tu progreso se guarda en tu cuenta y te sigue a cualquier dispositivo.',
    account_sign_in: 'Iniciar sesión con Google',
    account_sign_out: 'Cerrar sesión',
    account_not_enabled: 'Las cuentas todavía no están activadas en este sitio. Mientras tanto, tu progreso se guarda en este dispositivo.',
    account_sign_in_note: 'Inicia sesión para guardar tu progreso en la nube. Lo que ya jugaste aquí se suma a tu cuenta.',
    account_welcome: 'Hola, {name}. Tu progreso ahora se guarda en tu cuenta.',
    account_signed_out: 'Sesión cerrada. Este dispositivo vuelve a modo invitado.',
    account_gone: 'Esta cuenta se borró. Este dispositivo vuelve a modo invitado.',
    account_sync_error: 'No se pudo sincronizar tu cuenta. Tu progreso sigue en este dispositivo.',
    account_sign_in_error: 'No se pudo iniciar sesión.',
    account_sign_out_error: 'Tu sesión sigue abierta: no se pudo guardar tu último progreso. Revisa tu conexión e inténtalo de nuevo.',
    account_open_aria: 'Perfil y cuenta',
    settings_reset_yes: 'Sí, reiniciar de cero',
    settings_reset_cancel: 'Cancelar',

    toast_unlocked: '¡LOGRO DESBLOQUEADO!',
  },
};
