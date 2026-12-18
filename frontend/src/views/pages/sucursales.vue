<script setup>
import { ref, onMounted, computed, nextTick } from 'vue'
import '../../assets/css/roles.css'
import sucursalModal from '../../components/sucursalModal.vue'
import api from '../../api/axios'
import { useAuthStore } from '../../stores/auth'
import { useNotificationStore } from '../../stores/toastNotify'
import confirModal from '../../components/confirModal.vue'
import { setupLucide } from '../../assets/js/lucide'
import { puedeVer, puedeCrear, puedeEditar, puedeEliminar } from '../../helper/permisos'

const auth = useAuthStore()
const modalVisible = ref(false)
const sucursal = ref([])
const notif = useNotificationStore()
const sucursalSeleccionado = ref(null)
const confirmVisible = ref(false)
const sucursalAEliminar = ref(null)
const search = ref('')
const paginaActual = ref(1)
const itemsPorPagina = ref(10)
const codigoNuevo = ref('')

async function getSucursal() {
    try {
        const { data } = await api.get('/sucursal');
        sucursal.value = data;
        notif.notify('Roles recibidos exitosamente', 'success');
        await nextTick()
        setupLucide()
    } catch (error) {
        notif.notify(error.response.data.message, 'error');
    }
}

onMounted(async () => {
    await getSucursal();
    await setupLucide()
})

async function abrirModalNuevo() {
    sucursalSeleccionado.value = null
    try {
        const { data } = await api.get('/sucursal/siguiente-codigo')
        codigoNuevo.value = data.codigo
    } catch (error) {
        codigoNuevo.value = ''
        notif.notify('No se pudo generar el código', 'error')
    }
    modalVisible.value = true
}

async function crearSucursal(data){
    try{
        await api.post('/sucursal', data);
        modalVisible.value = false;
        await getSucursal();
        notif.notify('Rol creado exitosamente', 'success');
        await nextTick()
        setupLucide()
    } catch (err) {
        console.log(err)
        notif.notify('Error al crear el sucursal', 'error');
    }
}

function editarSucursal(soc){
    sucursalSeleccionado.value = soc;
    modalVisible.value = true;
}

async function actualizarSucursal(data){
    try{
        await api.put(`/sucursal/${data.id}`, data);
        modalVisible.value = false;
        await getSucursal();
        sucursalSeleccionado.value = null;
        notif.notify('Sucursal actualizado exitosamente', 'success');
        await nextTick()
        setupLucide()
    } catch (error) {
        console.log(error)
        notif.notify('Error al actualizar el sucursal', 'error');
    }
}

async function cambiarEstado(soc, nuevoEstado) {
    const anterior = soc.estado
    soc.estado = nuevoEstado
    try {
        await api.put(`/sucursal/${soc.id}/estado`, { estado: nuevoEstado })
        notif.notify('Estado actualizado exitosamente', 'success')
    } catch (err) {
        suc.estado = anterior
        notif.notify(err.response?.data?.message || 'Error al actualizar el estado', 'error')
    }
}

function eliminarSucursal(soc){
    sucursalAEliminar.value = soc;
    confirmVisible.value = true;
}

async function confirmarEliminar(){
    try {
        await api.delete(`/sucursal/${sucursalAEliminar.value.id}`);
        await getSucursal();
        confirmVisible.value = false;
        sucursalAEliminar.value = null;
        notif.notify('Rol eliminado exitosamente', 'success');
        await nextTick()
        setupLucide()
    } catch (error) {
        notif.notify('Error al eliminar el rol', 'error');
    }
}

const sucursalesFiltrados = computed(() => {
    if (!search.value) return sucursal.value;

    return sucursal.value.filter(suc =>
        suc.nombre.toLowerCase().includes(search.value.toLowerCase())
    );
})

const totalPaginas = computed(() => {
    return Math.ceil(sucursalesFiltrados.value.length / itemsPorPagina.value);
})

const sucursalPaginados = computed(() => {
    const inicio = (paginaActual.value - 1) * itemsPorPagina.value;
    const fin = inicio + itemsPorPagina.value;

    return sucursalesFiltrados.value.slice(inicio, fin);
})
</script>
<template>
    <div class="p-6 flex flex-col gap-6">
        <div class="flex items-center justify-between flex-wrap gap-4">
            <div>
                <p class="page-sub text-sm mt-1">Gestión de sucursales del sistema</p>
            </div>
            <button class="btn-primary flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium"
                @click="abrirModalNuevo" v-if="puedeCrear('sucursal')">
                <i data-lucide="plus" class="btn-icon w-5 h-5"></i> Nuevo Sucursal
            </button>
        </div>

        <div class="flex items-center gap-3 flex-wrap">
            <div class="search-wrap flex items-center gap-2 px-3 py-2 rounded-xl border flex-1"
                style="max-width:320px;">
                <i data-lucide="search" class="search-icon w-5 h-5 text-gray-400"></i>
                <input v-model="search" type="text" placeholder="Buscar sucursal..."
                    class="bg-transparent outline-none text-sm w-full search-input" />
            </div>
            <div class="flex items-center gap-2 px-3 py-2 rounded-xl border search-wrap text-sm" style="color:#9490b0;">
                <i data-lucide="filter" class="search-icon w-5 h-5 text-gray-400"></i>
                Filtrar
            </div>
        </div>

        <!-- ── Tabla ── -->
        <div class="card rounded-xl border overflow-x-auto">

            <!-- Header tabla -->
            <div class="table-header px-5 py-3 flex items-center justify-between border-b">
                <span class="text-xs font-medium uppercase tracking-widest" style="color:#55526a;">
                    Total: {{ sucursalesFiltrados.length }} sucursal
                </span>
                <span class="text-xs" style="color:#3e3c52;">Mostrando 1 – {{ sucursalesFiltrados.length }} de {{ sucursal.length }}</span>
            </div>

            <div class="overflow-x-auto">
                <table class="w-full border-collapse">
                    <thead>
                        <tr>
                            <th class="th text-left px-5 py-3 text-xs uppercase tracking-widest border-b">#</th>
                            <th class="th text-left px-5 py-3 text-xs uppercase tracking-widest border-b">Nombre</th>
                            <th class="th text-left px-5 py-3 text-xs uppercase tracking-widest border-b">Codigo</th>
                            <th class="th text-left px-5 py-3 text-xs uppercase tracking-widest border-b">Direccion</th>
                            <th class="th text-left px-5 py-3 text-xs uppercase tracking-widest border-b">Telefono</th>
                            <th class="th text-left px-5 py-3 text-xs uppercase tracking-widest border-b">Email</th>
                            <th class="th text-left px-5 py-3 text-xs uppercase tracking-widest border-b">Encargado</th>
                            <th class="th text-left px-5 py-3 text-xs uppercase tracking-widest border-b">Estado</th>
                            <th class="th text-center px-5 py-3 text-xs uppercase tracking-widest border-b">Acciones
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <!-- Fila 1 -->
                        <tr v-for="(soc, index) in sucursalPaginados" :key="soc.id" class="table-row">
                            <td class="td px-5 py-3 text-sm border-b" style="color:#55526a;">{{  (paginaActual - 1) * itemsPorPagina + index + 1 }}</td>
                            <td class="td px-5 py-3 text-sm border-b">
                                <div class="flex items-center gap-2">
                                    <span class="role-name">{{ soc.nombre }}</span>
                                </div>
                            </td>
                            <td class="td px-5 py-3 text-sm border-b">
                                <div class="flex items-center gap-2">
                                    <span class="role-name">{{ soc.codigo }}</span>
                                </div>
                            </td>
                            <td class="td px-5 py-3 text-sm border-b">
                                <div class="flex items-center gap-2">
                                    <span class="role-name">{{ soc.direccion }}</span>
                                </div>
                            </td>
                            <td class="td px-5 py-3 text-sm border-b">
                                <div class="flex items-center gap-2">
                                    <span class="role-name">{{ soc.telefono }}</span>
                                </div>
                            </td>
                            <td class="td px-5 py-3 text-sm border-b">
                                <div class="flex items-center gap-2">
                                    <span class="role-name">{{ soc.email }}</span>
                                </div>
                            </td>
                            <td class="td px-5 py-3 text-sm border-b">
                                <div class="flex items-center gap-2">
                                    <span class="role-name">{{ soc.encargado }}</span>
                                </div>
                            </td>
                            <td class="td px-5 py-3 text-sm border-b">
                                <select @change="cambiarEstado(soc, $event.target.value)" :value="soc.estado" class="text-xs rounded-full px-2 py-0.5 outline-none cursor-pointer border font-medium" :class="{
                                   'text-green-400 bg-green-400/10 border-green-400/20': soc.estado === 'A',
                                   'text-red-400 bg-red-400/10 border-red-400/20': soc.estado === 'I' }">
                                    <option value="A">Activo</option>
                                    <option value="I">Inactivo</option>
                                </select>
                            </td>
                            <td class="td px-5 py-3 text-sm border-b">
                                <div class="flex items-center justify-center gap-2">
                                    <button  @click="editarSucursal(soc)" v-if="puedeEditar('sucursal')" class="action-btn action-btn-edit px-3 py-1 rounded-lg text-xs border"><i
                                            data-lucide="pencil" class="action-btn-icon w-4 h-4"></i> </button>
                                    <button @click="eliminarSucursal(soc)" :disabled="!puedeEliminar('sucursal')" class="action-btn action-btn-del px-3 py-1 rounded-lg text-xs border"><i
                                            data-lucide="trash" class="action-btn-icon w-4 h-4"></i> </button>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <!-- Paginación -->
            <div class="px-5 py-3 flex items-center justify-between border-t table-header">
                <span class="text-xs" style="color:#55526a;">Página {{ paginaActual }} de {{ totalPaginas }}</span>
                <div class="flex items-center gap-2">
                    <button class="pag-btn px-3 py-1 rounded-lg text-xs border" :disabled="paginaActual === 1" @click="paginaActual--">← Anterior</button>
                    <button class="pag-btn pag-btn-active px-3 py-1 rounded-lg text-xs border" v-for="page in totalPaginas" :key="page" @click="paginaActual = page" :class="{ 'pag-btn-active': paginaActual === page }">{{ page }}</button>
                    <button class="pag-btn px-3 py-1 rounded-lg text-xs border " :disabled="paginaActual === totalPaginas" @click="paginaActual++">Siguiente →</button>
                </div>
            </div>

        </div>
        <confirModal v-if="confirmVisible" message="¿Seguro que deseas eliminar este sucursal?" @cancel="confirmVisible = false" @confirm="confirmarEliminar"/>
        <sucursalModal v-if="modalVisible" :sucursal="sucursalSeleccionado" :codigo="codigoNuevo" @close="() => { modalVisible = false; sucursalSeleccionado = null }" @save="crearSucursal" @update="actualizarSucursal" />

    </div>
</template>