import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { CalendarWeeklyPlan, CreateWeeklyPlan, IndexWeeklyPlans, ShowWeeklyPlan, UpdateWeeklyPlan } from "@/features/weekly-plans/weekly-plans";
import { CreateClient, IndexClients, ShowClient, UpdateClient } from "@/features/clients/clients";
import { CreateUser, IndexUsers, ShowUser, UpdateUser } from "@/features/users/users";
import { CreatePermission, IndexPermissions, UpdatePermission } from "@/features/permissions/permissions";
import { CreateDraftWeeklyPlan, IndexDraftWeeklyPlans, ShowDraftWeeklyPlan, UpdateDraftWeeklyPlan } from "@/features/draft-weekly-plans/draft-weekly-plans";
import { CreateLine, IndexLines, ShowLine, UpdateLine } from "@/features/lines/lines";
import { CreateCaptureField, IndexCaptureFields, ShowCaptureField, UpdateCaptureField } from "@/features/capture-fields/capture-fields";
import { CreateActivity, IndexActivities, ShowActivity, UpdateActivity } from "@/features/activities/activities";
import { CreatePackingMaterial, IndexPackingMaterials, ShowPackingMaterial, UpdatePackingMaterial } from "@/features/packing-materials/packing-materials";
import { CreatePerformance, IndexPerformances, ShowPerformance, UpdatePerformance } from "@/features/performances/performances";
import { CreateRawMaterial, IndexRawMaterials, ShowRawMaterial, UpdateRawMaterial } from "@/features/raw-materials/raw-materials";
import { CreateSku, IndexSkus, ShowSku, UpdateSku } from "@/features/skus/skus";
import { CreateTimeout, IndexTimeouts, ShowTimeout, UpdateTimeout } from "@/features/timeouts/timeouts";
import { CreateRecipient, IndexRecipients, ShowRecipient, UpdateRecipient } from "@/features/recipients/recipients";
import { Dashboard } from "@/features/dashboard/dashboard";
import { IndexPackingMaterialTransactions, ShowPackingMaterialTransaction, UpdatePackingMaterialTransaction } from "@/features/packing-material-transactions/packing-material-transactions";
import { Login } from "@/features/auth/auth";
import { NotFound, ProtectedLayout, PublicLayout, RequirePermission } from "@/features/shared/shared";
import { ShowWeeklyPlanTask, WeeklyPlanTaskAssignPersonel, WeeklyPlanTasksDetailsByLineDate } from "@/features/weekly-plan-tasks/weekly-plan-tasks";
import { WeeklyPlanTaskAssistant } from "@/features/weekly-plan-task-assistant/weekly-plan-task-assistant";

export default function AppRouter() {
    return (
        <BrowserRouter>
            <Routes>
                <Route element={<PublicLayout />}>
                    <Route path="*" element={<NotFound />} />
                    <Route path="/" element={<Navigate to={'/login'} replace />} />
                    <Route path="/login" element={<Login />} />
                </Route>

                <Route element={<ProtectedLayout focused />}>
                    <Route element={<RequirePermission permission="weekly-plan-tasks.view" />}>
                        <Route path="/planes-semanales/tareas/asignar-personal/:id" element={<WeeklyPlanTaskAssignPersonel />} />
                    </Route>
                </Route>

                <Route element={<ProtectedLayout />}>
                    <Route path="/dashboard" element={<Dashboard />} />

                    <Route element={<RequirePermission permission="lines.view" />}>
                        <Route path="/lineas" element={<IndexLines />} />
                        <Route path="/lineas/:id" element={<ShowLine />} />
                    </Route>
                    <Route element={<RequirePermission permission="lines.manage" />}>
                        <Route path="/lineas/crear" element={<CreateLine />} />
                        <Route path="/lineas/:id/editar" element={<UpdateLine />} />
                    </Route>

                    <Route element={<RequirePermission permission="capture-fields.view" />}>
                        <Route path="/campos-captura" element={<IndexCaptureFields />} />
                        <Route path="/campos-captura/:id" element={<ShowCaptureField />} />
                    </Route>
                    <Route element={<RequirePermission permission="capture-fields.manage" />}>
                        <Route path="/campos-captura/crear" element={<CreateCaptureField />} />
                        <Route path="/campos-captura/:id/editar" element={<UpdateCaptureField />} />
                    </Route>

                    <Route element={<RequirePermission permission="activities.view" />}>
                        <Route path="/actividades" element={<IndexActivities />} />
                        <Route path="/actividades/:id" element={<ShowActivity />} />
                    </Route>
                    <Route element={<RequirePermission permission="activities.manage" />}>
                        <Route path="/actividades/crear" element={<CreateActivity />} />
                        <Route path="/actividades/:id/editar" element={<UpdateActivity />} />
                    </Route>

                    <Route element={<RequirePermission permission="skus.view" />}>
                        <Route path="/skus" element={<IndexSkus />} />
                        <Route path="/skus/:id" element={<ShowSku />} />
                    </Route>
                    <Route element={<RequirePermission permission="skus.manage" />}>
                        <Route path="/skus/crear" element={<CreateSku />} />
                        <Route path="/skus/:id/editar" element={<UpdateSku />} />
                    </Route>

                    <Route element={<RequirePermission permission="packing-materials.view" />}>
                        <Route path="/items-material-empaque" element={<IndexPackingMaterials />} />
                        <Route path="/items-material-empaque/:id" element={<ShowPackingMaterial />} />
                    </Route>
                    <Route element={<RequirePermission permission="packing-materials.manage" />}>
                        <Route path="/items-material-empaque/crear" element={<CreatePackingMaterial />} />
                        <Route path="/items-material-empaque/:id/editar" element={<UpdatePackingMaterial />} />
                    </Route>

                    <Route element={<RequirePermission permission="raw-materials.view" />}>
                        <Route path="/items-materia-prima" element={<IndexRawMaterials />} />
                        <Route path="/items-materia-prima/:id" element={<ShowRawMaterial />} />
                    </Route>
                    <Route element={<RequirePermission permission="raw-materials.manage" />}>
                        <Route path="/items-materia-prima/crear" element={<CreateRawMaterial />} />
                        <Route path="/items-materia-prima/:id/editar" element={<UpdateRawMaterial />} />
                    </Route>

                    <Route element={<RequirePermission permission="timeouts.view" />}>
                        <Route path="/tiempos-muertos" element={<IndexTimeouts />} />
                        <Route path="/tiempos-muertos/:id" element={<ShowTimeout />} />
                    </Route>
                    <Route element={<RequirePermission permission="timeouts.manage" />}>
                        <Route path="/tiempos-muertos/crear" element={<CreateTimeout />} />
                        <Route path="/tiempos-muertos/:id/editar" element={<UpdateTimeout />} />
                    </Route>

                    <Route element={<RequirePermission permission="recipients.view" />}>
                        <Route path="/recipientes" element={<IndexRecipients />} />
                        <Route path="/recipientes/:id" element={<ShowRecipient />} />
                    </Route>
                    <Route element={<RequirePermission permission="recipients.manage" />}>
                        <Route path="/recipientes/crear" element={<CreateRecipient />} />
                        <Route path="/recipientes/:id/editar" element={<UpdateRecipient />} />
                    </Route>

                    <Route element={<RequirePermission permission="clients.view" />}>
                        <Route path="/clientes" element={<IndexClients />} />
                        <Route path="/clientes/:id" element={<ShowClient />} />
                    </Route>
                    <Route element={<RequirePermission permission="clients.manage" />}>
                        <Route path="/clientes/crear" element={<CreateClient />} />
                        <Route path="/clientes/:id/editar" element={<UpdateClient />} />
                    </Route>

                    <Route element={<RequirePermission permission="performances.view" />}>
                        <Route path="/rendimientos" element={<IndexPerformances />} />
                        <Route path="/rendimientos/:id" element={<ShowPerformance />} />
                    </Route>
                    <Route element={<RequirePermission permission="performances.manage" />}>
                        <Route path="/rendimientos/crear" element={<CreatePerformance />} />
                        <Route path="/rendimientos/:id/editar" element={<UpdatePerformance />} />
                    </Route>

                    <Route element={<RequirePermission permission="weekly-plans.view" />}>
                        <Route path="/planes-semanales" element={<IndexWeeklyPlans />} />
                        <Route path="/planes-semanales/calendario/:id" element={<CalendarWeeklyPlan />} />
                        <Route path="/planes-semanales/:id" element={<ShowWeeklyPlan />} />
                    </Route>
                    <Route element={<RequirePermission permission="weekly-plans.manage" />}>
                        <Route path="/planes-semanales/crear" element={<CreateWeeklyPlan />} />
                    </Route>
                    <Route element={<RequirePermission permission="weekly-plans.update" />}>
                        <Route path="/planes-semanales/:id/editar" element={<UpdateWeeklyPlan />} />
                    </Route>
                    <Route element={<RequirePermission permission="weekly-plan-tasks.view" />}>
                        <Route path="/planes-semanales/tareas/:id" element={<ShowWeeklyPlanTask />} />
                        <Route path="/planes-semanales/tareas/:lineCode/:date" element={<WeeklyPlanTasksDetailsByLineDate />} />
                    </Route>

                    <Route element={<RequirePermission permission="draft-weekly-plans.view" />}>
                        <Route path="/draft-planes-semanales" element={<IndexDraftWeeklyPlans />} />
                        <Route path="/draft-planes-semanales/:id" element={<ShowDraftWeeklyPlan />} />
                    </Route>
                    <Route element={<RequirePermission permission="draft-weekly-plans.manage" />}>
                        <Route path="/draft-planes-semanales/crear" element={<CreateDraftWeeklyPlan />} />
                        <Route path="/draft-planes-semanales/:id/editar" element={<UpdateDraftWeeklyPlan />} />
                    </Route>

                    <Route element={<RequirePermission permission="packing-material-transactions.view" />}>
                        <Route path="/material-empaque-transacciones" element={<IndexPackingMaterialTransactions />} />
                        <Route path="/material-empaque-transacciones/:id" element={<ShowPackingMaterialTransaction />} />
                    </Route>
                    <Route element={<RequirePermission permission="packing-material-transactions.manage" />}>
                        <Route path="/material-empaque-transacciones/:id/editar" element={<UpdatePackingMaterialTransaction />} />
                    </Route>

                    <Route element={<RequirePermission permission="weekly-plan-task-assistant.use" />}>
                        <Route path="/asistente-tareas" element={<WeeklyPlanTaskAssistant />} />
                    </Route>

                    <Route element={<RequirePermission adminOnly />}>
                        <Route path="/usuarios" element={<IndexUsers />} />
                        <Route path="/usuarios/crear" element={<CreateUser />} />
                        <Route path="/usuarios/:id/editar" element={<UpdateUser />} />
                        <Route path="/usuarios/:id" element={<ShowUser />} />

                        <Route path="/permisos" element={<IndexPermissions />} />
                        <Route path="/permisos/crear" element={<CreatePermission />} />
                        <Route path="/permisos/:id/editar" element={<UpdatePermission />} />
                    </Route>
                </Route>
            </Routes>
        </BrowserRouter>
    );
}
