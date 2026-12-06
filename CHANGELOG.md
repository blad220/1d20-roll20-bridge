## v24.2

- Replace the sequence-oriented composer with compact independent attack and damage tabs and shared attack methods/modifiers.
- Add inline modifier formulas, help disclosures, conditional parameter controls, selected modifier counts and collapsible calculation warnings.
- Keep the dialog open for repeated manual rolls; preserve selections when switching tabs; separate attack-only and damage-only calculation paths.
- Remove the multi-hit sequence editor and its entry buttons. No attack templates added.
- Full script syntax and isolated modifier phase classification tests passed. Browser layout, full source descriptions and journal action counters remain pending.

## v24.1

- Separate selected attack-source variables (`attack.*`, `weapon.selected.*`) from modifier-providing item and ability variables (`source.item.*`, `source.ability.*`).
- Add per-modifier source selection from linked inventory items and abilities, with preselection when entering the composer from a linked item card.
- Preserve source selections in editable multi-hit drafts and show selected source names in calculation details.
- Keep legacy `item.*` variables tied to the selected inventory weapon; unavailable source fields are not silently substituted.
- Full script syntax and isolated alias separation test passed. Browser integration and full source-aware formula editor previews remain pending.

## v24.0

- Add per-character persistent links between custom attack modifiers and catalog feature, spell, item and item ability cards.
- Support multiple modifier links per card and reuse the existing source picker and AttackComposer for each linked modifier.
- Preserve standalone actions, existing modes and manual resource control. Hide link and modifier editor buttons from the quick action dashboard.
- Preserve item ability links using existing mode identities; identify ordinary spells by slug and casting ability.
- Full script syntax and isolated link normalization test passed. Browser integration, full legacy attack migration and modifier-provided item formula context remain pending.

## v23.9

- Add a per-character custom attack modifier editor with up to 40 modifiers and 12 operations per modifier, plus JSON import/export.
- Support ability replacement, attack bonuses, typed damage, base damage type replacement, target save DC formulas and informational effects.
- Resolve formulas against current character and selected inventory weapon variables; integrate modifiers with single-hit and sequence composers.
- Keep ability-replacement methods mutually exclusive and all choices, resource expenditure and effect application manual.
- Full script syntax and isolated normalization/save DC resolution tests passed. Browser integration and direct attachment of modifiers to spell/feature/item cards remain pending.

## v23.8

- Add a temporary sequence editor for up to four independently configured attacks, using the existing AttackComposer.
- Support different current attack sources, methods, modifier parameters, roll modes and critical flags for individual attacks.
- Edit or remove drafted attacks and send individual or grouped attack, damage and target save information with shared journal grouping.
- Warn about repeated Sneak Attack, granted bonus damage, multiple Divine Smites and True Strike action-economy requirements; do not enforce or spend resources.
- Full script syntax and isolated sequence-warning smoke tests passed. Browser integration remains untested; drafts are session-dialog only, and alternate granted weapon modes must be selected in their original cards.

## v23.7

- Add declarative modifier parameter selectors and dynamic operation resolution.
- Add Divine Smite slot, edition and undead/fiend parameters; Precision, Trip, Menacing and Pushing Attack superiority dice; Rage damage and Stunning Strike save information.
- Add independent target saving throw information output, without rolling on behalf of targets or applying conditions.
- Warn about selecting multiple maneuvers; all resource expenditure and eligibility remain player-controlled.
- Full script syntax and isolated smite scaling, critical maneuver damage and save DC smoke tests passed. Browser integration and broader subclass coverage remain pending.

## v23.6

- Add reverse entry into the attack composer from supported spell cards and Rogue Sneak Attack features.
- Select a current attack source from inventory weapons, unarmed strikes and granted subclass weapons; preselect the originating modifier and spellcasting ability where available.
- Support 2024 True Strike, both catalog editions of Bless, Hex and Hunter's Mark, and 2024 Divine Smite where the modifier exists. Do not treat 2014 True Strike as the 2024 weapon attack spell.
- Retain independent roll controls and advisory eligibility warnings; opening the composer does not spend resources or change equipment.
- Full script syntax and isolated True Strike edition routing tests passed. Browser integration and changing granted weapon modes directly in the source picker remain pending.

## v23.5

- Extract attack modifier registry and ordered operation pipeline for ability replacement, optional radiant base damage, extra attack dice and typed damage.
- Migrate True Strike, Sneak Attack, Hex, Hunter's Mark and granted bonus damage; add manual ability replacement, Bless and base Divine Smite for paladins.
- Keep mutually exclusive attack methods and advisory warnings; no automatic spending or state mutations.
- Full userscript syntax check and isolated composition smoke test passed (ability replacement, critical damage, damage type inheritance and attack dice).
- Browser integration, spell-card entry, higher-slot smite scaling and additional modifier families remain pending.

## v23.4

- Add a shared single-hit attack context for inventory weapons, unarmed strikes and granted subclass weapons.
- Add a manual attack composition dialog with True Strike (2024), Sneak Attack, Hex, Hunter's Mark, granted bonus damage and user-entered formulas.
- Preview attack and typed damage separately, with critical dice, advisory eligibility warnings and journal grouping.
- Preserve existing standalone attack handlers; the composer does not spend actions, charges, resources or HP.
- Initial implementation supports one hit at a time; reverse entry from spell cards, multi-hit composition, full modifier catalog and browser integration tests remain pending.

## v23.3

- Reuse the custom mode editor for individual inventory items and their structured abilities, with independent persistent mode selection.
- Expose item and ability formula variables and current values in the editor and roll calculation.
- Preserve ability mode identity when editing or deleting other abilities via persisted identifiers; legacy abilities receive deterministic identifiers.
- Surface configured modes in inventory and equipped-item action cards. Keep ordinary weapon attacks, spell entries, descriptions and explicit activation controls intact.
- Mount equipped-item mode callbacks after generic roll binding. Mode rolls do not spend resources, charges, actions or HP.
- Item modes require the existing equipped/attuned action visibility rules; browser integration testing remains pending.

## v23.2

- Apply individual action-category tags to built-in granted attacks, tactical modes, bound weapons and Wild Shape attack buttons.
- Separate Beast tail reaction and bite healing, Astral Self summoning, and Drakewarden reaction damage from normal attacks.
- Reuse existing sheet and quick action button filters; retain mode selection and reference information.
- Exclude mode and ability editors from quick action cards; avoid undefined in dynamic card summaries.
- Existing roll handlers and state changes are unchanged. Inventory mode editor remains deferred; browser integration testing is pending.

## v23.1

- Add a persistent per-character custom mode editor for catalog features, with independent roll buttons, descriptions, formula variable help and action tags.
- Support up to 24 modes and 24 buttons per mode, optional critical damage dice and button-level filtering in sheet and quick action views.
- Add JSON import/export and an opt-in override of built-in dynamic modes; disabling restores built-in behavior.
- Custom mode buttons only send rolls and descriptions, without modifying actions, resources or health.
- Built-in button-level filtering and inventory ability mode editing remain future work.

## v23.0

- Add persistent user-defined Wild Shape profiles with manual stat-block AC, maximum HP, attack bonus and damage formula; provide Moon Druid level-dependent reference values.
- Add Dragonborn breath weapon modes for PHB 2014, PHB 2024 and Fizban variants, with character-level scaling and Constitution-based save DC.
- Add natural attack cards for Tabaxi, Aarakocra, Leonin, Tortle, Lizardfolk and Minotaur catalog features.
- Keep all transformations, health and resource changes player-controlled. No automatic monster-stat-block import or full transformation overlay.

## v22.9

- Add persistent inventory weapon selection to Hex Warrior, Battle Ready and Pact of the Blade feature controls.
- Reuse existing weapon profiles for optional Charisma or Intelligence attacks, without editing inventory items or changing the normal weapon roll path.
- Add Hexblade Curse, bonus damage, healing, Armor of Hexes and Master of Hexes tactical modes.
- Keep eligibility advisory and rolls player-controlled. Pact selection is manual; the 2014 pact alone does not grant Charisma weapon attacks.
- Wild Shape and racial attack profiles are deferred.

## v22.8

- Add 2024 Beast Master Primal Companion modes for land, sea and sky, with scaling AC, maximum HP, attack and damage formulas.
- Add Drakewarden elemental companion and breath modes, scaling bite damage, infused strikes and resistance information.
- Add Hunter prey, defensive tactics and higher-level feature modes for both editions.
- Support tactical attack formulas using Wisdom or companion-specific attack modifiers rather than always Intelligence.
- Keep selections persistent and all state changes manual. Legacy Beast Master stat blocks and individual companion HP tracking remain unsupported.

## v22.7

- Add persistent tactical feature modes for Artillerist cannon, Arcane Firearm and detonation; Battle Smith defender and Arcane Jolt; and Swarmkeeper Gathered Swarm.
- Support attack, damage, healing and information-only actions with edition-specific formulas, subclass level scaling and dynamic action tags.
- Keep companion attack rolls independent of the owner's attack conditions; state and resources remain unchanged by these controls.
- Include Battle Smith in Extra Attack hints. Two-cannon and full companion state management remain manual.

## v22.6

- Extend dynamic feature cards to Soulknife psychic blades, Beast natural weapons and Astral Self arms.
- Persist mode, attack ability and manual weapon bonus per character and feature; calculate level-dependent dice and display action tags.
- Include optional Beast bite healing information, tail AC reaction and Astral Self summoning rolls without automatic state changes.
- Consolidate granted attack roll handling. Individual button-level filtering and full subclass coverage remain future work.

## v22.5

- Move Armorer weapons into a persistent dynamic Arcane Armor feature card with model selection and multi-category filtering.

## v22.4

- Add subclass-granted weapon cards for Armorer armor models, recognizing the 2014 and revised catalog entries.
- Include Guardian, Infiltrator and revised Dreadnaught weapons, level-dependent damage, Improved Arsenal and the level 5 Extra Attack hint.
- Offer Intelligence or the conventional weapon ability, adjustable weapon bonuses, critical damage and separate optional Lightning Launcher bonus damage.
- Keep all models available for manual selection, send rolls with calculation details and journal grouping without spending actions or switching armor automatically.

## v22.3

- Replace universal ability gameplay restrictions with advisory warnings for unmet conditions, usage limits, unavailable actions, insufficient resources and parameter ranges.
- Add an application dialog with independently selectable, unchecked-by-default state changes; allow sending rolls without changing character state.
- Make concentration replacement explicit through the optional self-effect activation choice.
- Keep technical formula validation and nonnegative resource accounting. Existing automatic effect expiration and legacy ability paths are unchanged.

## v22.2

- Add an optional integer parameter requested once per universal ability activation, with formula-driven minimum, maximum and default.
- Expose `$input.amount` in ability formulas and editor hints using the configured default as a preview.
- Reject invalid values and cancel before spending resources; include the selected amount in roll calculation details.
- Healing and temporary HP rolls still require manual application.

## v22.1

- Add timed mechanical effects to universal abilities, using existing equipment modifier calculations.
- Support numerical bonuses, advanced modifier operations, stacking groups, skill and save advantage/disadvantage.
- Store active effects in the existing effect tracker, expire universal effects on forward round changes, and confirm replacement of existing concentration.
- Include active effects in calculation cache dependencies.

## v22.0

- Add a shared configurable ability editor for catalog features and inventory abilities.
- Support attack, typed damage, healing, temporary HP and saving throw DC formulas, conditions, activation, usage limits and resource costs.
- Apply configured abilities through an explicit confirmation and existing storage transaction mechanism.
- Retain legacy individual roll controls; duration and concentration are informational and HP results require manual application.

## v21.9

- Add per-component usage limits by tracked turn, round, short rest or long rest, with formula-based maximum uses.
- Add item charge and registered resource costs, including formula-based costs.
- Preview available components without spending resources; confirm costs before damage submission and use existing storage transaction rollback.
- Reset component usage limits on applicable rests.

## v21.8

- Add optional numeric and boolean activation conditions to custom weapon damage components.
- Support logical AND, OR and NOT in the restricted formula parser.
- Expose character conditions, active effects, health percentage and turn action availability as formula variables.
- Show skipped conditional components in the weapon damage preview.

## v21.7

- Add up to six independently configured custom weapon damage components, with dynamic formulas and damage types.
- Support every-hit or manually selected hit application and per-component critical dice rules.
- Show component previews and separate damage rolls in Roll20 chat.

## v21.6

- Add custom armor and shield creation and editing.
- Add custom weapon damage type metadata and inventory preview.
- Add item and ability context variables to supported equipment roll paths and formula help.

## v21.5

- Compile extended formulas locally with a restricted expression parser (no eval).
- Support min, max, floor, ceil, round, abs, if and numeric comparisons.
- Support dynamic dice counts and sizes using braced variables, e.g. `${rogue.sneak.dice}d6`.
- Search variable hints and insert braced tokens; preserve formula whitespace.

## v21.4

- Add combat, skill, save, movement, resource, spell slot and equipped weapon variables.
- Add custom item dialog with weapon creation and editing, attack ability selection, weapon properties and mastery.
- Reuse existing weapon combat and equipment mechanics.

## v21.3

- Add dynamic character variables to custom roll formulas: ability scores and modifiers, proficiency, levels, spell statistics, HP and equipment bonuses.
- Resolve variables at roll time and include the resolved formula in chat.
- Add variable reference with current values to formula prompts and clickable insertion in item ability editors.

## v21.2

- Resolve class and subclass feature descriptions from structured feature blocks using title and level.
- Preserve nested headings, lists and table rows in reference text.
- Retain legacy heading lookup for older page layouts.

## v21.0

- Контрастное имя персонажа в главной панели независимо от темы сайта.
- Шапка с именем, общим уровнем, классами и бонусом мастерства в Листе и Действиях.
- Компактный лист по умолчанию без отдельного переключателя.
- Настройки проверок убраны из Листа; сохранены в Бросках.
- Характеристики перемещены в начало Листа.

## v20.9

- Подсказки безоружного удара: название, попадание и урон; динамические подсказки боевых карточек.
- Подробные поля расчёта характеристик, навыков, спасбросков, инициативы, оружия, безоружных ударов и заклинаний.
- Общее добавление исходной формулы к сообщениям бросков Roll20 с учётом лимита длины.
- Для ручных и отдельных специальных формул без метаданных источник бонусов не предполагается.

## v20.8

- Спритні атаки: автоматический выбор лучшего модификатора Силы/Ловкости для подходящего оружия монаха.
- Кость боевых искусств заменяет меньшую стандартную кость оружия; учитываются хват и уровень монаха, редакции 2014/2024.
- Проверка экипированных доспехов, щита и неподходящего оружия; отключение боевых искусств при нарушении условий.
- Согласованный расчёт боевой карточки, инвентаря и бросков Roll20.
- Захват и толчок пока не автоматизированы.

## v20.7

- Переключение хвата универсального оружия из боевой карточки; изменение формулы урона.
- Базовый справочник свойств мастерства 2024 и ручное подтверждение выбранного мастерства.
- Кнопки применения эффектов с подтверждением условий, расчёт Сл Topple и урона Graze, дополнительный бросок Cleave.
- Nick и эффекты на целях учитываются вручную.

## v20.6

- Автоматическое распознавание экипированных Wraps of Unarmed Prowess / Обмотки беззбройної сили +1/+2/+3.
- Бонус к попаданию и урону обычных безоружных ударов и боевых искусств монаха; не применяется к оружию.
- Отображение бонуса в инвентаре и сообщении Roll20; слот рук по умолчанию.
- При нескольких обмотках используется наибольший бонус.

## v20.5

- Отправка описаний заклинаний непосредственно в Roll20, независимо от компактного режима.
- Использование отображаемого текста и повторная загрузка отсутствующих описаний заклинаний.
- Приоритет полного справочного описания особенностей над краткой заметкой.
- Возвращена отправка описаний предметов из боевых карточек.
- Предупреждение вместо пустого описания; справочные сообщения не расходуют ресурсы.

## v20.4

- Добавлена безоружная атака независимо от экипировки: отдельные попадание и урон.
- Добавлен вариант боевых искусств монаха с костями 2014/2024 и ручным подтверждением условий.
- Используются существующие режимы атаки, учёт действий и журнал Roll20.

## v20.3

- Убраны быстрые кубики и поле произвольной формулы из Листа; они доступны во вкладке Броски.
- В Листе сохранены режим проверки и ситуационный бонус.
- Кликабельные характеристики, навыки и спасброски сохранены.

## v20.2

- Карточки всех шести характеристик стали кнопками проверок с отображением бонуса.
- Скрыты дублирующие кнопки характеристик в листе; боевые проверки сохранены.
- Используется существующий обработчик rollCheck и передача в Roll20.

## v20.1

- Restore interactive ability, skill, saving throw, initiative and hit-die buttons in the character sheet.
- Show all skills by default for new preferences; preserve saved filter settings.
- Expose quick dice, custom formulas, tool checks and concentration saves in the sheet and combat views.
- Add an optional situational numeric bonus for checks and saves; raw dice remain unmodified.
- Keep weapon and damage/attack spell controls in the combat dashboard; retain non-attack/non-damage spell application and reference controls in the sheet.
- Preserve HP presentation and existing Roll20 bridge handlers.

# Changelog

## 20.0
- Подготовка к распространению через GitHub.
- Постоянное имя файла и адреса автоматических обновлений.
- Инструкция установки и обновления.
- Игровой код версии 19.9 сохранён.

## 19.9
- Цветовая индикация HP, крупные цифры, автоматические информационные статусы здоровья.
