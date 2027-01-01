# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev        # Vite dev server
npm run build      # tsc -b && vite build
npm run lint       # eslint .
npm run preview
npx tsc -b --noEmit   # typecheck only
```

No test setup exists in this repo.

Env: `VITE_BASE_URL` (API base URL) in `.env`.

## Stack

React 19 + React Compiler (babel plugin, enabled in `vite.config.ts`) · TypeScript · Vite · Tailwind v4 (CSS-first, no tailwind.config) · React Router v7 · TanStack Query (server state) · Redux Toolkit (auth only) · react-hook-form · zod v4 · MUI/Headless UI/framer-motion for UI bits · lucide-react icons · react-select · react-dropzone · recharts (charts) · ExcelJS + file-saver (Excel export) · @react-pdf/renderer (PDF).

Path alias: `@/*` → `./src/*` (configured in both `vite.config.ts` and `tsconfig.app.json`).

### Styling

Tailwind v4 CSS-first: design tokens live in `@theme` in `src/index.css` — `canvas` / `surface` / `line` / `line-strong` / `ink` / `ink-muted` / `ink-subtle` (cool neutrals) plus the teal accent `brand` / `brand-strong` (hover) / `brand-soft` (active/selected tint) / `brand-ink` (text on `brand-soft`). `ink` is for text; fills, primary buttons, focus rings/outlines, selected states and meters use `brand`. react-select fields take `theme={brandSelectTheme}` (`shared/infrastructure/utils/selectTheme.ts`). Same file defines the reusable component classes used across screens: `.text_form_field(_error)`, `.form`, `.title` / `.title-2` / `.main_title`, `.table-wrapper` / `.table` / `.thead` / `.thead-th` / `.tbody` / `.tbody-tr` / `.tbody-td`, `.input-filter`, `.loading-sweep`. Prefer these tokens/classes over ad-hoc hex colors.

### Responsive

Every screen must work from 360px. Below `lg` (1024px, `DESKTOP_QUERY` + `useMediaQuery` in `shared/hooks`) `ProtectedLayout` swaps `CustomSideBar` for `MobileNavigation` (`CustomHeader` bar + `SidebarDrawer`); both render `SidebarContent`. `main` padding is `p-4 sm:px-6 lg:px-8 lg:py-6`, `Modal`/`Drawer` bodies are `p-4 sm:p-6` and `CustomForm` is `p-4 sm:p-8`: negative margins that bleed to the edge must use the same breakpoints.

- Screen headers: `.screen-header` wrapping `Title` + `.screen-actions` (stacked on phones).
- Tables: `.stacked-table` turns each row into a card below `sm`. `Table` and `DashboardTable` label the cells from their headers (up to 10 columns); raw tables add the class and `data-label` on each `<td>`. A cell whose direct child is `ActionsMenu` moves to the top-right corner of the card.
- Inputs are 16px below `sm` so iOS does not zoom in. Controls revealed on hover also need `pointer-coarse:opacity-100`.
- PDFs: inline `PDFViewer` only on desktop, `PDFDownloadLink` below `lg` (`TransactionDocumentPreview`).

## Architecture

Feature-sliced clean architecture. Each feature under `src/features/<kebab-name>/` has three layers:

```
domain/           datasources/ (abstract class), repositories/ (abstract class), schemas/ (zod), types/ (z.infer + *Form types)
infrastructure/   datasources/ (Impl against AxiosInstance), repositories/ (Impl, pure delegation)
presentation/     screens/, components/, providers/
```

Data flow: **Screen → provider singleton → Repository → Datasource → axios**.

- Datasource impls own all error handling and zod validation: `safeParse` the response, throw `"Información no válida"` / `"Error no controlado"` on failure, and in `catch` do `if (isAxiosError(error)) throw new Error(error.response?.data.message)`.
- Repository impls delegate straight through — no try/catch, no logic.
- Providers are classes that wrap a repository, instantiated once at the bottom of their own file and exported as a camelCase singleton (e.g. `packingMaterialProvider`), wired with `api` from `@/config/http/axios`.

`src/features/packing-materials` is the canonical reference implementation of the full CRUD slice. Read it before writing a new feature. The `/scaffold-feature` skill (`.claude/skills/scaffold-feature/SKILL.md`) generates a slice following it.

Current features: `activities`, `auth`, `biometric-queries`, `capture-fields`, `clients`, `dashboard`, `draft-weekly-plans`, `draft-weekly-plan-tasks`, `line-activities`, `line-dependencies`, `line-fields`, `lines`, `packing-materials`, `packing-material-transactions`, `packing-material-transaction-items`, `performances`, `permissions`, `positions`, `raw-materials`, `recipients`, `shared`, `skus`, `sku-packing-materials`, `skus-raw-materials`, `timeouts`, `user-permissions`, `users`, `weekly-plan-employees`, `weekly-plans`, `weekly-plan-tasks`, `weekly-plan-task-employees`, `weekly-plan-task-grn-records`, `weekly-plan-task-lot-records`, `weekly-plan-task-observations`, `weekly-plan-task-performance-records`, `weekly-plan-task-timeouts`. Not every feature is a full CRUD slice — some (e.g. `packing-material-transaction-items`, `weekly-plan-task-observations`, `weekly-plan-task-employees`, `line-dependencies`, `line-fields`, `line-activities`) exist only as sub-resources consumed from another feature's screens through modals/drawers/panels. `permissions` is a CRUD catalog without show screen (`/permisos`, `/permisos/crear`, `/permisos/:id/editar`; `DELETE /permissions/{id}` has no backend `destroy` yet); `permissionProvider.getAllPermissions` (no `limit`) feeds the permission select of `UserPermissionsPanel` (`user-permissions`), which `ShowUser` (`/usuarios/:username`) renders to list, add (`POST /user-permissions`, only unassigned permissions) and remove (`DELETE /user-permissions/{id}`) a user's permissions read from `GET /users/getUserPermissions/{username}`; creating a user navigates straight to its detail. Role `admin` has every permission (`isAdminRole` in `users`; `ShowUser` renders `UserFullAccessNotice` instead of the panel and `usePermissions().hasPermission` returns true), only role `user` gets permissions assigned. Users have no delete endpoint and are keyed by `username`. `biometric-queries` is read-only (no screens): `biometricQueryProvider.getEmployeesByLineCode` feeds the replacement/addition selects of the task staff confirm with line `LDC` (`REPLACEMENT_LINE_CODE`). `recipients` is a CRUD catalog (`/recipients`, name filter, no bulk upload) whose `weight` is always in pounds (LBS): label it "Peso (LBS)" and render it with `RecipientWeightValue`.

`dashboard` is read-only: `/dashboard` (landing, no route guard) reads `GET /dashboards/inProgressTasks` (all status-4 tasks, refetched every minute) and `GET /dashboards/{weeklyFinishedTasks,weeklyLineCompliance}?weeklyPlanId=` (without it the backend uses the current ISO week's plan, 404 if none). Permission `dashboards.view`; without it the screen shows `DashboardAccessNotice` and fetches nothing. `weeklyPlanId` lives in the URL via `useDashboardFilters` (`''` = current week); `DashboardWeekPicker` lists plans from `weeklyPlanProvider.getWeeklyPlans('', '')` only with `weekly-plans.view`. Each section owns its query (`useDashboard*` hooks over `useDashboardQuery`). `PlanMeter` (registered fill, hatched pending, plan marker, overshoot; `tone="delay"` paints overshoot amber for elapsed hours) is the shared plan-vs-actual meter.

Staffing configuration lives at the **line** level, without quotas (spec `feat-references/line-activities-without-quotas.md`): `ShowLine` tabs are `fields` · `activities` · `positions` · `configurations` · `dependencies` (`?tab=`). `activities` renders `LineActivitiesConfigurator lineCode` (`GET/POST /lines/{code}/activities`, `DELETE /line-activities/{id}`, no `PATCH`; permissions `lines.view` / `lines.manage`), `positions` renders `PositionsByLine lineId lineCode` (`GET /positions?line_id=`, body with `line_id`, code unique across the whole catalog) and `configurations` renders `LinePerformances` (performances filtered by `lineCode`). `Line` carries the counts `activities` / `positions`; mutations refresh them with `invalidateLineQueries`. `/rendimientos/:id` (`ShowPerformance`) only shows `PerformanceHeader`. Create/edit from a line navigates to `/rendimientos/crear?lineCode=X` / `/rendimientos/:id/editar?lineCode=X` and returns to `/lineas/X?tab=configurations`.

Task staff (`weekly-plan-task-employees`) is tied to the line's activities: `useTaskLineActivities(lineCode)` (task `line_code`) reads `GET /lines/{code}/activities` (reusing `lineActivitiesQueryKey` from `line-activities`) and `buildActivitySlots` turns them into `ActivitySlot`s (`used` = people placed; there is no maximum per activity) rendered by `StaffActivityBoard`. The assign screen is designed for a small/medium tablet, not desktop: `/planes-semanales/tareas/asignar-personal/:id` hangs from `<ProtectedLayout focused />` (no sidebar, `h-dvh`), targets are ≥44px and the board grid uses container queries because `ShowWeeklyPlanTask` reuses it read-only inside the desktop layout. The board shows one pane at a time (`BoardToolbar`: pool / «En actividades» tabs + search); read-only shows both without toolbar. Every person is an `EmployeeTile`: holding it (`useLongPress`, 400 ms) opens the photo in `EmployeePhotoLightbox`, which is why touch drag is disabled; tapping tiles builds a selection (`useActivityBoard`) and `AssignDock`, fixed at the bottom, lists every activity as an `AssignTargetButton` (tap to place; also a native HTML5 drop target, with mouse only) plus, for a single person, `AssignDockActions` (replace, undo replace, remove). `StationAddEmployee` in each activity opens a `TouchSheet` + `EmployeePicker` (full-height sheet, multi-select; without `formatSubmit` it picks one and submits, as in replace) with the pool and the additions; there is no react-select in this screen. Status 2 confirm: there is no separate candidates list — the pool ("Por asignar") holds the line candidates and additions land already assigned to the activity they were added from. Cards come from `buildConfirmBoardCards` (keys `candidate:<id>` / `addition:<id>`, routed by `useCandidateRows.assignCards`/`replaceCard`/`undoReplaceCard`/`removeCard`); a replacement keeps the activity and removed candidates are listed at the pool footer to restore. Confirm is blocked while any employee is still in the pool (except on wildcard lines). `ConfirmSummaryBar` (`summaryBar` prop) occupies the fixed bottom area while nobody is selected and holds the confirm button. Status 3/4: placing people fires one `PATCH /weekly-plan-task-employees/{id}` per person (`useUpdateTaskEmployeeActivity`, which keeps the cards in their new station via `pendingMoves` until the refetch lands) and «Quitar» removes them (`DELETE`); there are no add/replace endpoints. Assignments use `line_activity_id`; historical ones may have `line_activity_id`/`activity`/`position` = `null`. "Cargar configuración anterior" reads `GET /weekly-plan-tasks/lines/{line_code}/lastEmployeesConfiguration`.

Production capture per task depends on the line's `capture_type` (read with `useLineByCode` from `lines`): `pallet` → `weekly-plan-task-performance-records`, `lot` → `weekly-plan-task-lot-records`, `product` → `weekly-plan-task-product-records` + `weekly-plan-task-grn-records` (spec `feat-references/product-capture-forms-updated.md`: GRN cabecera fija con body plano; productos con los campos `level === 'item'` de la línea en `values`, `raw_material_id` como select de `GET /raw-materials?is_trimmed=true` vía `RawMaterialFieldControl` (se puede repetir en el GRN) y `recipient_id` como select de `GET /recipients` vía `RecipientFieldControl`, enviado junto a `recipient_qty`; `net_weight` = bruto − cantidad × peso del recipiente es calculado: `ProductRecordEstimate` lo previsualiza y `validateProductRecordRules` valida par recipiente/cantidad, tara ≤ bruto y Σ neto ≤ MP aplicada; el uso del GRN se mide con Σ `net_weight`). `ModalCreateWeeklyPlanTaskProductRecord` es un wizard (`useProductCaptureWizard`): elegir/crear GRN → registrar un producto y cerrar; desde el picker cada GRN se edita (`PUT /weekly-plan-task-grn-records/{id}` solo con los campos cambiados, `useSaveGrnRecord` decide crear/actualizar), elimina con sus productos (`DELETE`, `useDeleteGrnRecord`) o se cierra (spec `feat-references/weekly-plan-task-grn-records-closing.md`: paso `close-grn`, `POST /weekly-plan-task-grn-records/{id}/close` con `applied_raw_lbs` + `rejected_lbs`, `useCloseGrnRecord`). El GRN nace abierto sin MP aplicada ni rechazo (no se envían al crear ni al editar abierto; sin MP aplicada no hay barra de uso ni tope de peso neto); cerrado (`is_closed`) queda bloqueado: editarlo/eliminarlo o registrar productos en él exige `weekly-plan-task-grn-records.update` y su edición incluye MP aplicada y rechazo. `getGrnRecordAccess` (`canWrite`/`canClose`) + `useGrnRecordPermissions` deciden qué se muestra, y `useProductCaptureWizard` vuelve al picker si el paso deja de estar permitido. `ShowWeeklyPlanTask` renderiza `WeeklyPlanTaskGrnRecordsPanel` (solo lectura, mismo query que `useGrnRecords`) antes de los productos en líneas `product`: estado, ingreso/MP aplicada/saldo, rendimiento (`GrnYieldMeter`: peso neto y rechazo sobre MP aplicada), observaciones y cierre. The lot slice reuses the generic pieces of the pallet slice (`useLineCaptureFields`, `getCaptureBlocker`, `PerformanceRecordCaptureForm` with `renderEstimate`, `PerformanceRecordRow`, table head/skeleton/empty state, error utils) and only adds its own cells, totals and estimate. `WeeklyPlanTaskCaptureRecordsPanel` / `getTaskCaptureAction` in `weekly-plan-tasks` pick the family.

### Barrel files

Every directory has a barrel named after itself (`domain/domain.ts`, `presentation/screens/screens.ts`, …), and each feature has a root barrel `<feature-name>/<feature-name>.ts` re-exporting all three layers. **Import from the feature root barrel**, e.g. `import { packingMaterialProvider, type PackingMaterialItemForm } from "@/features/packing-materials/packing-materials"`. Same for shared: `@/features/shared/shared`. Adding a file means adding its `export *` line to the leaf barrel.

Note this creates circular imports inside a feature (schemas import types from the root barrel and vice versa) — that's the existing convention, follow it.

### Shared layer (`src/features/shared`)

`shared` does **not** follow the three-layer feature shape. Its top-level dirs (each with its own barrel, all re-exported from `shared/shared.ts`):

```
components/       design system + form fields (flat, one file per component)
hooks/            usePagination, usePermissions (file usePermission.ts), useNotification, useUrlFilters, useFilters
animations/       framer-motion wrappers: FadeIn(Up|Down|Left|Right), BlurIn, ScaleIn(Bounce), RotateIn, SlideInUp, StaggerContainer/StaggerItem
core/             initializer/AppInitializer, navigation/NAV_SECTIONS, notifications/
domain/           schemas, types (incl. FilterField, BulkUploadColumn, Option), interfaces, errors (DomainError), validation (FileRules, extraordinaryOptions, trueOrFalseOptions)
infrastructure/   utils/utils.ts, providers/ (ToastNotificationProvider, ToastStore), data/
presentation/     screens/ (Loading, LoadingData, Spinner, NotFound), layouts/ (ProtectedLayout, PublicLayout)
references/       @react-pdf/renderer documents (e.g. PackingMaterialTransactionDocument)
```

- Components: `Table`/`Thead`/`Tbody`/`Tr`/`Th`/`Td`, `CustomForm`, `CustomFilledButton`, `CustomNavTable`, `CustomNavLink`, `CustomHeader`, `CustomSideBar`, `Title`, `Pagination`, `Modal`, `Drawer`, `ActionsMenu`, `Toaster`, `ErrorComponent`, `SpinnerComponent`, `StatusTag` (Activo/Inactivo pill from a flag), `InformationField` (label/value pair, optional `mono`), `TimelineStep` (label + date or "Sin registrar"), and cards `BarChartCard` / `DonutSummaryCard` / `InfoCard` / `DateCard`.
- `FiltersButton` + `FiltersDrawer` (same file): filter UI for index screens, driven by a `FilterField<T>[]` config plus `{ filters, setFilters, clearFilters }` from a filter hook.
- `BulkUploadModal`: Excel bulk upload — takes `columns: BulkUploadColumn[]` (template headers, downloadable via `downloadExcelTemplate`), `upload: (file) => Promise<string>` (usually `xProvider.uploadFile`), `onSuccess`; parses `Línea N: …` backend errors into a per-row list.
- Form fields: `TextFormField`, `TextAreaFormField`, `SelectFormField`, `DateFormField`, `FileFormField`, `PasswordFormField` — all generic over the form type, taking `register` / `validation` / `errorMessage`. `SignatureFormField` is the exception: canvas signature bound via `control` (`useController`), yields a PNG `File`.
- Schemas: `ApiResponseSchema` / `ApiPaginatedResponseSchema` (every feature's paginated schema extends one), plus `FileResponseSchema` and chart datum schemas.
- `useUrlFilters` is exported from `hooks/useUrlFilters` but **not** from the `hooks` barrel — import it by path. Feature-specific filter hooks wrap it under `<feature>/infrastructure/filters/`, one file each: `<x>FilterSchema.ts`, `default<X>Filters.ts`, `<x>FilterFields.ts` (`FilterField<T>[]` for `FiltersDrawer`), `use<X>Filters.ts`, plus `filters.ts` barrel (see `clients`).
- `useFilters` (`hooks/useFilters`, also **not** in the barrel) is the local-state twin of `useUrlFilters`: same `{ filters, setFilters, clearFilters }` contract and same `{ schema, defaults }` props, but backed by `useState` — use it when the filters should not appear in the URL (see `useWeeklyPlanTaskFilters`).

`shared/infrastructure/utils/utils.ts`: query-param helpers (`getQueryParam`, `queryParamExists`, `handleSetQueryParam`, `handleDeleteQueryParam`, `setQueryParams`), date helpers (`formatDateValue`, `getCurrentDate`, `parseDateValue`, `getIsoWeekDates`), `downloadBase64File` (for base64 payloads returned by the API), `exportToExcel`, `downloadExcelTemplate`, `formatNumber` (`es-GT`), and signature-canvas helpers (`getCanvasPoint`, `resizeSignatureCanvas`, `canvasToPngFile`).

### Dates

Fechas del backend se muestran **tal y como vienen**: sin `Intl`, sin `toLocale*`, sin conversión de zona horaria; solo un fallback cuando son `null`. La única adaptación permitida es para inputs `datetime-local` (`toDateTimeInputValue` / `toDateTimePayloadValue` en `shared/infrastructure/utils/utils.ts`), que exigen `YYYY-MM-DDTHH:mm`. El backend trabaja en hora de Guatemala (`APP_TIMEZONE`).

### Auth

JWT in `localStorage.AUTH_TOKEN`, injected by an axios request interceptor. `AppInitializer` (wrapping the router in `main.tsx`) calls `checkStatus()` on boot and dispatches `login`/`logout` into the Redux `auth` slice — the only Redux state. `ProtectedLayout` redirects to `/login` when `!isSignedIn`.

### Permissions

Backend contract: `feat-references/route-permissions.md`. Every API route except login/check-status requires at least one permission (`recurso.accion`: `view` reads, `manage` writes, `execute` plant operation, `confirm`/`use` one-off actions); role `admin` bypasses them, and `/usuarios` + `/permisos` are admin-only. `Permission` / `PermissionRequirement` / `AccessRule` live in `shared/domain/types`; `can(user, required)` and `canAccess(user, rule)` (any-of, admin passes) in `shared/infrastructure/utils/permissions.ts`.

- Routes: each group in `router.tsx` is wrapped in `<RequirePermission permission=… />` or `<RequirePermission adminOnly />` inside `ProtectedLayout`; without access it renders `Forbidden`. Index/show use `<x>.view`, crear/editar use `<x>.manage`.
- Menu: `NavItem` carries `permission` / `adminOnly`; `CustomSideBar` renders `getVisibleNavSections(canAccess)` (empty sections are dropped).
- In screens: `usePermissions().hasPermission(required)` or `<Can permission=…>` to hide buttons. `ActionMenuItem` accepts `permission` / `adminOnly` and `ActionsMenu` drops items the user can't use (and renders nothing when none is left; inside conditional spreads use `as const` on the permission literal). Create/bulk upload/edit/delete → `<x>.manage`; task start/end, captures, timeouts, observations and staff changes → `weekly-plan-tasks.execute` (ANDed into the panels' `editable` flag); task create/edit/delete, assign date, split → `weekly-plan-tasks.manage`; draft confirm → `draft-weekly-plans.confirm`; delivering packing material → `packing-material-transactions.manage`.
- Section tabs (`lineSectionTabs`) carry a `permission`; `useLineSectionTab` returns only the allowed `tabs`, and screens mount a panel only when `hasLineSectionTab` says so (hidden panels would still fetch).
- Catalogs from other resources (combos, drawers, task hooks): gate the query with `enabled: … && hasPermission('<x>.view')` instead of letting it 403. `SelectFormField` / `AsyncSelectFormField` take `requiredPermission` (disabled, empty, plus `PermissionNotice`); the async wrappers (`SkuSelectFormField`, `PackingMaterialSelectFormField`, `PerformanceSelectFormField`) already pass it. Forms that waited for catalog data also render when the permission is missing. `PermissionNotice` is the inline "sin permiso" line for drawers/modals. Hooks shared with task screens (`useLineByCode`, `useLineCaptureFields`, `useTaskLineActivities`) skip the request and expose `missingPermissionError(permission)` as `error` so the existing error UI shows it; `WeeklyPlanTaskCaptureRecordsPanel` shows a notice without `lines.view`.
- 403: the axios response interceptor shows one warning toast per 3 s for `GET` 403s (mutations already toast via `onError`) and never logs out; `isForbiddenError(error)` (message equals `FORBIDDEN_MESSAGE`) stops TanStack Query retries.

### Notifications

Not a toast library — a `NotificationAdapter` interface (`success` / `error` / `warning` / `information` / `question`) implemented by `ToastNotificationProvider`, exposed via `NotificationContext` and consumed with `useNotification()`. `question(message, buttonLabel, desc, callback)` is the confirm dialog used before destructive mutations.

### Routing

All routes are declared centrally in `src/router.tsx` — scaffolding a feature does not register them. Route paths are **Spanish** while feature folders are English. Standard CRUD shape: `/<path>`, `/<path>/crear`, `/<path>/:id`, `/<path>/:id/editar`, each group wrapped in its own `<Route element={<ProtectedLayout />}>`. Sidebar links and breadcrumbs derive from `NAV_SECTIONS` in `shared/core/navigation/navigation.ts` — add new routes there too.

Path → feature: `/lineas` lines · `/campos-captura` capture-fields · `/actividades` activities · `/posiciones` positions · `/skus` skus · `/items-material-empaque` packing-materials · `/items-materia-prima` raw-materials · `/tiempos-muertos` timeouts · `/recipientes` recipients · `/clientes` clients · `/usuarios` users · `/permisos` permissions · `/rendimientos` performances · `/planes-semanales` weekly-plans · `/draft-planes-semanales` draft-weekly-plans · `/material-empaque-transacciones` packing-material-transactions (no create route) · `/dashboard` · `/login`. `weekly-plan-employees` has no routes registered (disabled on purpose).

Non-CRUD routes exist too: `/planes-semanales/calendario/:id`, `/planes-semanales/tareas/:id`, `/planes-semanales/tareas/:lineCode/:date`, `/planes-semanales/tareas/asignar-personal/:id` (renders the `weekly-plan-task-employees` roster/assignment components).

### Screen conventions

- Index: `useSearchParams` + `usePagination` → `useQuery` with `queryKey: ['getX', page + 1, rowsPerPage]`, table, delete `useMutation` guarded by `notification.question`, `<Pagination />`. Catalog indexes also carry `FiltersButton`/`FiltersDrawer` and a "Carga Masiva" `BulkUploadModal` (datasource exposes `uploadFile(file): Promise<string>`).
- Create/Update: `useForm<XForm>()` + a shared `<XFormComponent register={register} errors={errors} />` inside `CustomForm`, submit via `useMutation`, `notification.success(message)` then `navigate` back to the index.
- Guard rendering with `if (isLoading) return <Loading />` then `if (data) return (...)`.
- Sub-resources (transaction items, task observations, …) are edited in place from the parent screen via `Modal` / `Drawer` / side panels driven by query params (`handleSetQueryParam` / `queryParamExists`), not by their own routes; after mutating, `queryClient.invalidateQueries` / `refetch` the parent query.

## Skills

- **`/frontend-design`** — invocarla **siempre** que se pida generar vistas/pantallas/componentes nuevos de UI, o cambios de estilos/diseño visual. Cargarla *antes* de escribir el JSX o las clases de Tailwind, no después.
- **`/scaffold-feature`** — para crear un nuevo slice CRUD bajo `src/features`.

## Modularity

Todo código escrito debe ser lo más modular posible: ningún `.tsx` debe quedar sobrecargado.

- Si una parte de un componente/screen se puede extraer a su propio componente, extraerla y pasarle la información por props (en `presentation/components/` de la feature, con su `export *` en el barrel).
- Funciones y lógica que no sea JSX (cálculos, transformaciones, formateos, mapeos) van como utils/helpers en `infrastructure/` de la feature correspondiente (p. ej. `infrastructure/utils/` o `infrastructure/helpers/`), no inline en el `.tsx`.

## Language

UI copy, notification messages, validation messages, and commit messages are in Spanish. Code identifiers are English.

## Comments

**NUNCA** agregar comentarios en el código (ni `//`, ni `/* */`, ni JSDoc, ni `{/* */}` en JSX), en ningún archivo nuevo o modificado.

## Verification

**NUNCA** verificar los cambios en el navegador (ni preview/dev server, ni screenshots, ni browser tools) después de realizar cambios.
