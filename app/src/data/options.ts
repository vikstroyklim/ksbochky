export type PriceDelta =
  | { kind: "fixed"; value: number }
  | { kind: "percent"; percent: number }
  | { kind: "range"; min: number; max: number };

export type OptionChoice = {
  key: string;
  label: string;
  priceDelta: PriceDelta;
  hint?: string;
  quantity?: boolean;
};

export type OptionGroup = {
  key: string;
  label: string;
  type: "single" | "multi";
  choices: OptionChoice[];
};

const EXTRA_MARKUP = 1.2;
const WINDOWS_MARKUP = 1.15;

function roundRub(value: number) {
  return Math.round(value);
}

function fixed(value: number, markup = EXTRA_MARKUP): PriceDelta {
  return { kind: "fixed", value: roundRub(value * markup) };
}

function range(min: number, max: number, markup = EXTRA_MARKUP): PriceDelta {
  return { kind: "range", min: roundRub(min * markup), max: roundRub(max * markup) };
}

function percent(percentValue: number): PriceDelta {
  return { kind: "percent", percent: percentValue };
}

export const OPTION_GROUPS: OptionGroup[] = [
  {
    key: "entrance",
    label: "Вход и козырьки",
    type: "multi",
    choices: [
      { key: "extra_arch", label: "Арка", priceDelta: fixed(6500) },
      { key: "extra_canopy", label: "Козырёк", priceDelta: fixed(5500) },
      { key: "extra_porch", label: "Крыльцо", priceDelta: fixed(15000) },
      { key: "extra_porch_120_200", label: "Крыльцо к бане 120×200", priceDelta: fixed(25000) },
      { key: "extra_side_entry_barrel", label: "Боковой вход (Бочка/Квадробочка)", priceDelta: fixed(10500) },
      { key: "extra_side_entry_sail", label: "Боковой вход (Парус)", priceDelta: fixed(13000) },
      { key: "extra_side_entry_viking", label: "Боковой вход (Викинг)", priceDelta: fixed(42000) },
      { key: "extra_side_entry_viking_canopy", label: "Боковой вход Викинг с козырьком", priceDelta: fixed(52500) },
      { key: "extra_vestibule_15m", label: "Боковой вход с тамбуром 1.5 м", priceDelta: fixed(133000) },
      {
        key: "extra_size_plus20cm",
        label: "Увеличение габаритов на 20 см",
        hint: "12% от стоимости бани",
        priceDelta: percent(12),
      },
    ],
  },
  {
    key: "doors_windows",
    label: "Двери и окна",
    type: "multi",
    choices: [
      { key: "extra_door_metal", label: "Входная дверь металлическая", priceDelta: fixed(19000) },
      { key: "extra_door_glass_170_70", label: "Стеклянная дверь 170×70", priceDelta: fixed(12000) },
      { key: "extra_door_glass_180_70", label: "Стеклянная дверь 180×70", priceDelta: fixed(16000) },
      { key: "extra_door_glass_190_70", label: "Стеклянная дверь 190×70", priceDelta: fixed(20000) },
      { key: "extra_window_transom_30_40", label: "Форточка 30×40", priceDelta: fixed(4000) },
      { key: "extra_window_60_80", label: "Окно 60×80", priceDelta: fixed(5000) },
      { key: "extra_window_move_end_to_side", label: "Перенос окна с торца на бок", priceDelta: fixed(1100) },
      { key: "extra_window_oval_420_180", label: "Окно для Овала 4.20×180 (без ламинации)", priceDelta: fixed(90000) },
      { key: "extra_windowsill", label: "Подоконник", priceDelta: fixed(4500) },
    ],
  },
  {
    key: "steam_room",
    label: "Парная и печь",
    type: "multi",
    choices: [
      { key: "extra_firebox_remote", label: "Выносная топка (стандарт)", priceDelta: fixed(12000) },
      { key: "extra_stove_fence", label: "Ограждение печи", priceDelta: fixed(6500) },
      { key: "extra_stove_fence_fancy", label: "Ограждение печи (забор)", priceDelta: fixed(9500) },
      { key: "extra_headrest", label: "Подголовник", priceDelta: fixed(600), quantity: true },
      { key: "extra_stones_20kg", label: "Камни 20 кг", priceDelta: fixed(600), quantity: true },
      { key: "extra_shelf_pullout", label: "Выдвижной полок в парной", priceDelta: fixed(5500) },
      { key: "extra_steam_lining_aspen", label: "Обшивка парной осиной", priceDelta: fixed(95000) },
      { key: "extra_steam_led_strip", label: "Светодиодная подсветка в парной", priceDelta: fixed(18000) },
      { key: "extra_under_bench_light", label: "Подсветка под полоком (2 плафона)", priceDelta: fixed(5000) },
      { key: "extra_second_breath", label: "Второе дыхание", priceDelta: fixed(20000) },
      { key: "extra_bastu", label: "Басту", priceDelta: fixed(20000) },
      { key: "extra_stove_mesh_std", label: "Сетка-каменка (стандарт/арабеска)", priceDelta: fixed(7000) },
      { key: "extra_stove_mesh_grild", label: "Сетка-каменка грилд", priceDelta: fixed(8000) },
    ],
  },
  {
    key: "electric_light",
    label: "Электрика и свет",
    type: "multi",
    choices: [
      { key: "extra_wiring_retro", label: "Ретро проводка", priceDelta: range(36800, 57800) },
      { key: "extra_chandelier", label: "Люстра в КО", priceDelta: fixed(7000) },
      { key: "extra_cable_to_outside_lamp", label: "Вывод кабеля под светильник на улицу (2 шт.)", priceDelta: fixed(2100) },
      { key: "extra_two_entry_lamps", label: "Два светильника у входной двери", priceDelta: fixed(5500) },
      { key: "extra_hidden_wiring_sail", label: "Скрытая электрика (Парус/БКБ)", priceDelta: fixed(16000) },
      { key: "extra_rcd", label: "Диф-автомат", priceDelta: fixed(3000) },
      { key: "extra_breaker_16a", label: "Автомат 16А", priceDelta: fixed(1500) },
      { key: "extra_wiring_steam", label: "РГКМ проводка в парной", priceDelta: fixed(6000) },
      { key: "extra_sail_light_per_meter", label: "Подсветка Парус вместо лент (за 1 м)", priceDelta: fixed(5000), quantity: true },
    ],
  },
  {
    key: "shower_water",
    label: "Помывочная и вода",
    type: "multi",
    choices: [
      { key: "extra_shower_tray_acryl", label: "Поддон акриловый 120×80/70 или 110×80", priceDelta: fixed(15000) },
      { key: "extra_shower_tray_metal", label: "Поддон металлический 70×70 / 80×80", priceDelta: fixed(8500) },
      {
        key: "extra_boiler_plumbing_full",
        label: "Бойлер/насос/разводка/смеситель (полная)",
        priceDelta: fixed(55000),
      },
      { key: "extra_tap_outlet", label: "Вывод крана от бака через стену", priceDelta: fixed(3000) },
      { key: "extra_cold_water_tank", label: "Бак для холодной воды", priceDelta: fixed(9500) },
      { key: "extra_summer_shower", label: "Летний душ (бак 50–60 л)", priceDelta: fixed(18000) },
      { key: "extra_roof_tank_heated", label: "Бак с подогревом на крыше 110 л", priceDelta: fixed(23000) },
      { key: "extra_bench_for_water", label: "Скамейка под воду", priceDelta: fixed(4500) },
      { key: "extra_toilet_install", label: "Унитаз с установкой", priceDelta: fixed(12000) },
      { key: "extra_shower_cladding_full", label: "Обшивка душевой пластиком (вся кабинка)", priceDelta: fixed(26500) },
      { key: "extra_shower_cladding_two_sides", label: "Обшивка душевой с двух сторон", priceDelta: fixed(19000) },
      { key: "extra_shower_wood_tray_90_90", label: "Поддон деревянный 90×90 с трапиком", priceDelta: fixed(7500) },
      { key: "extra_shower_corner_100_100", label: "Угловая помывочная 100×100 (без двери)", priceDelta: fixed(16000) },
      { key: "extra_shower_u_100_100", label: "П-образная помывочная 100×100 (без двери)", priceDelta: fixed(21000) },
      { key: "extra_shower_curved_big", label: "Большая изогнутая помывочная (без двери)", priceDelta: fixed(29500) },
      { key: "extra_tank_through_heat_exchanger", label: "Вынос бака через теплообменник в помывочную", priceDelta: fixed(3000) },
      { key: "extra_shower_curtain_straight", label: "Душевая шторка (прямая)", priceDelta: fixed(3200) },
      { key: "extra_shower_curtain_corner", label: "Душевая шторка (угловая)", priceDelta: fixed(4200) },
    ],
  },
  {
    key: "finish_treatment",
    label: "Отделка и обработка",
    type: "multi",
    choices: [
      { key: "extra_additional_strip", label: "Дополнительная лента", priceDelta: fixed(5000) },
      { key: "extra_tikkurila", label: "Обработка Тиккурила", priceDelta: fixed(21000) },
      { key: "extra_pinotex_tinted", label: "Замена пропитки на Пинотекс колеруемый", priceDelta: fixed(7500) },
      { key: "extra_protective_inside", label: "Внутренняя обработка защитным составом", priceDelta: fixed(10000) },
      {
        key: "extra_protective_inside_big",
        label: "Внутренняя обработка (Квадроовалы/Викинги/Парус Ш300)",
        priceDelta: fixed(19000),
      },
      { key: "extra_treatment_3_layers", label: "Обработка бани в три слоя", priceDelta: fixed(3500) },
      { key: "extra_treatment_3_layers_quadrooval", label: "Обработка квадро-овалов в 3 слоя", priceDelta: fixed(7000) },
      { key: "extra_flat_floor_quadrooval", label: "Ровный пол в квадроовалах", priceDelta: fixed(31500) },
      { key: "extra_flat_floor_sail", label: "Ровный пол в парусах и квадробочках", priceDelta: fixed(16000) },
      { key: "extra_shingles_to_floor_quadrooval", label: "Черепица до пола в квадроовалах", priceDelta: fixed(16000) },
      { key: "extra_shingles_to_floor_sail", label: "Черепица до пола в квадробочках и парусах", priceDelta: fixed(10500) },
      { key: "extra_quartzvinyl_warm_m2", label: "Кварцвинил с утеплением пола (за 1 м²)", priceDelta: fixed(5800), quantity: true },
      { key: "extra_quartzvinyl_cold_m2", label: "Кварцвинил без утепления пола (за 1 м²)", priceDelta: fixed(4800), quantity: true },
    ],
  },
  {
    key: "storage_furniture",
    label: "Мебель и хранение",
    type: "multi",
    choices: [
      { key: "extra_boiler_box_60_60", label: "Ящик под бойлер 60×60", priceDelta: fixed(10500) },
      { key: "extra_boiler_box_120_70", label: "Ящик под бойлер 120×70", priceDelta: fixed(17000) },
      { key: "extra_upper_box", label: "Ящик под потолком (закрывающийся)", priceDelta: fixed(4500) },
      { key: "extra_shelf", label: "Полка", priceDelta: fixed(2500) },
      { key: "extra_under_bench_box", label: "Ящик для вещей под пологом", priceDelta: fixed(5500) },
      { key: "extra_chest_250", label: "Рундук более 250 см", priceDelta: fixed(6300) },
      { key: "extra_kitchen_60_120", label: "Кухня 60×120", priceDelta: fixed(26500) },
      { key: "extra_bed_foldable", label: "Спальное место раскладное", priceDelta: fixed(8500) },
      { key: "extra_table_fold", label: "Откидной столик", priceDelta: fixed(5000) },
      { key: "extra_table_side", label: "Приставной стол", priceDelta: fixed(6000) },
      { key: "extra_rack_3", label: "Стеллаж 3 полки", priceDelta: fixed(6300) },
      { key: "extra_rack_5", label: "Стеллаж 5 полок", priceDelta: fixed(10500) },
      { key: "extra_drawers", label: "Ящики", priceDelta: fixed(3500) },
      { key: "extra_long_led_lamp", label: "Длинная светодиодная лампа", priceDelta: fixed(2100) },
      { key: "extra_backrest", label: "Спинка над лавкой", priceDelta: fixed(2100) },
      { key: "extra_abatjour_existing", label: "Абажур на имеющуюся лампу", priceDelta: fixed(1100), quantity: true },
      { key: "extra_abatjour_with_lamp", label: "Абажур с лампой", priceDelta: fixed(2100), quantity: true },
      { key: "extra_step_triple", label: "Тройная ступенька (в высоту)", priceDelta: fixed(1600) },
      { key: "extra_step_double", label: "Ступень двойная (в ширину)", priceDelta: fixed(3000) },
      { key: "extra_firewood_honeycomb", label: "Дровник «соты» 60×40 (за 1 шт.)", priceDelta: fixed(2100), quantity: true },
    ],
  },
  {
    key: "chimney_roof",
    label: "Дымоход и защита",
    type: "multi",
    choices: [
      { key: "extra_chimney_black", label: "Чёрный дымоход", priceDelta: fixed(6000) },
      { key: "extra_chimney_extension", label: "Удлинение дымохода", priceDelta: fixed(4500) },
      { key: "extra_fireproof_sheet", label: "Притопочный лист", priceDelta: fixed(2100) },
      { key: "extra_minerit_board", label: "Минерит плита (за 1 лист)", priceDelta: fixed(4200), quantity: true },
      { key: "extra_canopy_firebox", label: "Козырёк над выносной топкой", priceDelta: fixed(6000) },
      { key: "extra_canopy_side_entry", label: "Козырёк над боковым входом", priceDelta: fixed(6000) },
      { key: "extra_faucet_trushin", label: "Кран имени Трушина", priceDelta: fixed(6500) },
      { key: "extra_vent_grille_1_wall", label: "Вентиляционная решётка (1 стена)", priceDelta: fixed(550) },
      { key: "extra_vent_grille_3_walls", label: "Вентиляционная решётка (3 стены)", priceDelta: fixed(1600) },
      { key: "extra_vent_grille_4_walls", label: "Вентиляционная решётка (4 стены)", priceDelta: fixed(2100) },
      { key: "extra_replace_beam_150_100", label: "Замена бруса 150×100 (за 1 шт.)", priceDelta: fixed(2100) },
      { key: "extra_replace_beam_150_150", label: "Замена бруса 150×150 (за 1 шт.)", priceDelta: fixed(3200) },
      { key: "extra_replace_beam_200_200", label: "Замена бруса 200×200 (за 1 шт.)", priceDelta: fixed(8400) },
    ],
  },
  {
    key: "windows",
    label: "Окна (дополнительно)",
    type: "multi",
    choices: [
      { key: "win_160_80", label: "Окно 160×80", priceDelta: fixed(20000, WINDOWS_MARKUP), quantity: true },
      { key: "win_160_80_lam", label: "Ламинация 160×80", priceDelta: fixed(4000, WINDOWS_MARKUP), quantity: true },
      { key: "win_160_80_tint", label: "Тонировка 160×80", priceDelta: fixed(5000, WINDOWS_MARKUP), quantity: true },

      { key: "win_200_120", label: "Окно 200×120", priceDelta: fixed(24000, WINDOWS_MARKUP), quantity: true },
      { key: "win_200_120_lam", label: "Ламинация 200×120", priceDelta: fixed(5000, WINDOWS_MARKUP), quantity: true },
      { key: "win_200_120_tint", label: "Тонировка 200×120", priceDelta: fixed(7000, WINDOWS_MARKUP), quantity: true },

      { key: "win_200_180", label: "Окно 200×180", priceDelta: fixed(26000, WINDOWS_MARKUP), quantity: true },
      { key: "win_200_180_lam", label: "Ламинация 200×180", priceDelta: fixed(5000, WINDOWS_MARKUP), quantity: true },
      { key: "win_200_180_tint", label: "Тонировка 200×180", priceDelta: fixed(10000, WINDOWS_MARKUP), quantity: true },

      { key: "win_80_60", label: "Окно 80×60", priceDelta: fixed(10000, WINDOWS_MARKUP), quantity: true },
      { key: "win_80_60_lam", label: "Ламинация 80×60", priceDelta: fixed(4000, WINDOWS_MARKUP), quantity: true },
      { key: "win_80_60_tint", label: "Тонировка 80×60", priceDelta: fixed(4000, WINDOWS_MARKUP), quantity: true },

      { key: "win_220_120", label: "Окно 220×120", priceDelta: fixed(25000, WINDOWS_MARKUP), quantity: true },
      { key: "win_220_120_lam", label: "Ламинация 220×120", priceDelta: fixed(5000, WINDOWS_MARKUP), quantity: true },
      { key: "win_220_120_tint", label: "Тонировка 220×120", priceDelta: fixed(9000, WINDOWS_MARKUP), quantity: true },

      { key: "win_100_80", label: "Окно 100×80", priceDelta: fixed(18000, WINDOWS_MARKUP), quantity: true },
      { key: "win_100_80_lam", label: "Ламинация 100×80", priceDelta: fixed(5000, WINDOWS_MARKUP), quantity: true },
      { key: "win_100_80_tint", label: "Тонировка 100×80", priceDelta: fixed(4000, WINDOWS_MARKUP), quantity: true },

      { key: "win_120_70", label: "Окно 120×70", priceDelta: fixed(17000, WINDOWS_MARKUP), quantity: true },
      { key: "win_120_70_lam", label: "Ламинация 120×70", priceDelta: fixed(5000, WINDOWS_MARKUP), quantity: true },
      { key: "win_120_70_tint", label: "Тонировка 120×70", priceDelta: fixed(4000, WINDOWS_MARKUP), quantity: true },

      { key: "win_200_100", label: "Окно 200×100", priceDelta: fixed(22000, WINDOWS_MARKUP), quantity: true },
      { key: "win_200_100_lam", label: "Ламинация 200×100", priceDelta: fixed(5000, WINDOWS_MARKUP), quantity: true },
      { key: "win_200_100_tint", label: "Тонировка 200×100", priceDelta: fixed(6000, WINDOWS_MARKUP), quantity: true },

      { key: "win_dome_viking_200_140", label: "Купольное (Викинг) 200×140", priceDelta: fixed(38000, WINDOWS_MARKUP), quantity: true },
      { key: "win_dome_viking_200_140_lam", label: "Ламинация купольного 200×140", priceDelta: fixed(6000, WINDOWS_MARKUP), quantity: true },
      { key: "win_dome_viking_200_140_tint", label: "Тонировка купольного 200×140", priceDelta: fixed(5000, WINDOWS_MARKUP), quantity: true },

      { key: "win_220_180", label: "Окно 220×180", priceDelta: fixed(30000, WINDOWS_MARKUP), quantity: true },
      { key: "win_220_180_lam", label: "Ламинация 220×180", priceDelta: fixed(6000, WINDOWS_MARKUP), quantity: true },
      { key: "win_220_180_tint", label: "Тонировка 220×180", priceDelta: fixed(10000, WINDOWS_MARKUP), quantity: true },

      { key: "win_100_60", label: "Окно 100×60", priceDelta: fixed(16000, WINDOWS_MARKUP), quantity: true },
      { key: "win_100_60_lam", label: "Ламинация 100×60", priceDelta: fixed(5000, WINDOWS_MARKUP), quantity: true },
      { key: "win_100_60_tint", label: "Тонировка 100×60", priceDelta: fixed(4000, WINDOWS_MARKUP), quantity: true },

      { key: "win_180_180", label: "Окно 180×180", priceDelta: fixed(27000, WINDOWS_MARKUP), quantity: true },
      { key: "win_180_180_lam", label: "Ламинация 180×180", priceDelta: fixed(5000, WINDOWS_MARKUP), quantity: true },
      { key: "win_180_180_tint", label: "Тонировка 180×180", priceDelta: fixed(7000, WINDOWS_MARKUP), quantity: true },

      { key: "win_100_40", label: "Окно 100×40", priceDelta: fixed(8000, WINDOWS_MARKUP), quantity: true },
      { key: "win_100_40_lam", label: "Ламинация 100×40", priceDelta: fixed(2000, WINDOWS_MARKUP), quantity: true },
      { key: "win_100_40_tint", label: "Тонировка 100×40", priceDelta: fixed(3000, WINDOWS_MARKUP), quantity: true },

      { key: "win_180_80", label: "Окно 180×80", priceDelta: fixed(24000, WINDOWS_MARKUP), quantity: true },
      { key: "win_180_80_lam", label: "Ламинация 180×80", priceDelta: fixed(4000, WINDOWS_MARKUP), quantity: true },
      { key: "win_180_80_tint", label: "Тонировка 180×80", priceDelta: fixed(4000, WINDOWS_MARKUP), quantity: true },

      { key: "win_140_120", label: "Окно 140×120", priceDelta: fixed(16000, WINDOWS_MARKUP), quantity: true },
      { key: "win_140_120_lam", label: "Ламинация 140×120", priceDelta: fixed(3000, WINDOWS_MARKUP), quantity: true },
      { key: "win_140_120_tint", label: "Тонировка 140×120", priceDelta: fixed(5000, WINDOWS_MARKUP), quantity: true },

      { key: "win_dome_viking_250_200", label: "Купольное (Викинг) 250×200", priceDelta: fixed(44000, WINDOWS_MARKUP), quantity: true },
      { key: "win_dome_viking_250_200_lam", label: "Ламинация купольного 250×200", priceDelta: fixed(8000, WINDOWS_MARKUP), quantity: true },
      { key: "win_dome_viking_250_200_tint", label: "Тонировка купольного 250×200", priceDelta: fixed(7000, WINDOWS_MARKUP), quantity: true },

      { key: "win_single_chamber", label: "Однокамерное", priceDelta: fixed(57000, WINDOWS_MARKUP), quantity: true },
      { key: "win_single_chamber_lam", label: "Ламинация однокамерного", priceDelta: fixed(8000, WINDOWS_MARKUP), quantity: true },
      { key: "win_single_chamber_tint", label: "Тонировка однокамерного", priceDelta: fixed(7000, WINDOWS_MARKUP), quantity: true },

      {
        key: "win_panoramic_entry_viking",
        label: "Панорамный вход в Викинг (кругл. 230×255 с дверью)",
        priceDelta: fixed(79000, WINDOWS_MARKUP),
        quantity: true,
      },
      { key: "win_panoramic_entry_viking_lam", label: "Ламинация панорамного входа", priceDelta: fixed(8000, WINDOWS_MARKUP), quantity: true },
      { key: "win_panoramic_entry_viking_tint", label: "Тонировка панорамного входа", priceDelta: fixed(15000, WINDOWS_MARKUP), quantity: true },

      { key: "win_400_400", label: "Окно 400×400", priceDelta: fixed(8000, WINDOWS_MARKUP), quantity: true },
      { key: "win_400_400_lam", label: "Ламинация 400×400", priceDelta: fixed(2000, WINDOWS_MARKUP), quantity: true },
      { key: "win_400_400_tint", label: "Тонировка 400×400", priceDelta: fixed(3000, WINDOWS_MARKUP), quantity: true },
    ],
  },
];
