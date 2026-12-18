<script setup>
import { ref, watch, onMounted, computed } from 'vue'
import '../assets/css/rolModal.css'
import { useNotificationStore } from '../stores/toastNotify'
import { toUpperCase } from '../helper/textHelper'
import { setupLucide } from '../assets/js/lucide'
import api from '../api/axios'
import { useAuthStore } from '../stores/auth'

const props = defineProps({
    user: {
        type: Object,
        default: null
    },
    currentRole: {
        type: String,
        default: ''
    }
})

const auth = useAuthStore()
const emit = defineEmits(['close', 'save', 'update'])
const notif = useNotificationStore()

const roles = ref([])
const sucursales = ref([])
const username = ref('')
const password = ref('')
const rol = ref('')
const activo = ref('')
const nombre = ref('')
const apellido = ref('')
const email = ref('')
const sucursal = ref('')
const verPassword = ref(false)

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const MIN_PASSWORD = 8

const accesoGlobal = computed(() => {
    const r = (props.currentRole || '').toUpperCase()
    return ['SUPERADMIN', 'GERENTE GENERAL'].includes(r)
})

const requiereSucursal = computed(() => {return Number(rol.value) !== 6})

const idEdit = computed(() => (props.user ? props.user.id : null))

const rolesFiltrados = computed(() => {
    return roles.value.filter(r => {
        if (r.id === 1) return false
        if (Number(auth.user?.rolid) === 6 && r.id === 6) {
            return false
        }
        if (Number(auth.user?.rolid) === 7 && [6,7].includes(Number(r.id))) {
            return false
        }
        return true
    })
})

async function getRols() {
    try {
        const { data } = await api.get('/roles')
        roles.value = data
    } catch (error) {
        notif.notify('Error al conectar con la base de datos', 'error')
    }
}

async function getSucursales() {
    if (!accesoGlobal.value) return

    try {
        const { data } = await api.get('/sucursal')
        sucursales.value = data
    } catch (error) {
        notif.notify('Error al cargar las sucursales', 'error')
    }
}

onMounted(() => {
    setupLucide()
    getRols()
    getSucursales()
})

function guardar() {
    const emailLimpio = email.value.trim().toLowerCase()
    const esCrear = !props.user

    if (!nombre.value || !apellido.value || !username.value || !rol.value || !activo.value) {
        notif.notify('Campos obligatorios', 'warning')
        return
    }

    if (!EMAIL_REGEX.test(emailLimpio)) {
        notif.notify('Ingrese un correo electrónico válido', 'warning')
        return
    }

    if (esCrear && !password.value) {
        notif.notify('La contraseña es obligatoria', 'warning')
        return
    }

    if (password.value && password.value.length < MIN_PASSWORD) {
        notif.notify(`La contraseña debe tener al menos ${MIN_PASSWORD} caracteres`, 'warning')
        return
    }

    if (accesoGlobal.value && requiereSucursal.value && !sucursal.value) {
    notif.notify('Selecciona una sucursal', 'warning')
    return
    }

    const data = {
        nombre: nombre.value,
        apellido: apellido.value,
        username: username.value,
        email: emailLimpio,
        rol_id: rol.value,
        activo: activo.value
    }

    if (password.value) data.password = password.value

    if (Number(auth.user?.rolid) === 7) {
        data.sucursal_id = Number(auth.user?.sucursal_id)
    } else if (accesoGlobal.value && requiereSucursal.value) {
        data.sucursal_id = Number(sucursal.value)
    } else if (accesoGlobal.value) {
        data.sucursal_id = null
    }

    if (props.user) {
        emit('update', { id: props.user.id, ...data })
    } else {
        emit('save', data)
    }
}

watch(() => props.user, (newUser) => {
    if (newUser) {
        username.value = newUser.username
        email.value = newUser.email
        nombre.value = newUser.nombre
        apellido.value = newUser.apellido
        password.value = ''
        rol.value = Number(newUser.rol_id)
        activo.value = newUser.activo ?? ''
        sucursal.value = newUser.sucursal_id != null
        ? String(newUser.sucursal_id)
        : ''
    } else {
        limpiar()
    }
}, { immediate: true })

function limpiar() {
    username.value = ''
    password.value = ''
    rol.value = ''
    activo.value = ''
    nombre.value = ''
    apellido.value = ''
    email.value = ''
    sucursal.value = ''
}

function cerrarmodal() {
    limpiar()
    emit('close')
}
</script>

<template>
    <div class="modal-backdrop fixed inset-0 flex items-center justify-center z-50 px-4 py-4">

        <!-- La caja nunca supera el alto de la pantalla -->
        <div class="modal-box rounded-2xl border w-full flex flex-col overflow-hidden"
             style="max-width: 720px; max-height: calc(100vh - 2rem);">

            <!-- Cabecera (fija) -->
            <div class="shrink-0 flex items-center justify-between px-6 pt-5 pb-4">
                <div class="flex flex-col gap-0.5">
                    <h2 class="text-base font-semibold modal-title">{{ idEdit ? 'Editar Usuario' : 'Nuevo Usuario' }}</h2>
                    <p class="text-xs modal-sub">Completa los campos para {{ idEdit ? 'editar el usuario' : 'crear el usuario' }}</p>
                </div>
                <button @click="cerrarmodal"
                    class="modal-close w-8 h-8 rounded-lg flex items-center justify-center text-sm border">✕</button>
            </div>

            <div class="modal-divider shrink-0"></div>

            <!-- Cuerpo (con scroll) -->
            <div class="flex-1 min-h-0 overflow-y-auto px-6 py-4" style="overscroll-behavior: contain;">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-3">

                    <!-- Nombres -->
                    <div class="flex flex-col gap-1">
                        <label class="text-xs font-medium uppercase tracking-widest field-label">
                            Nombres <span class="field-required">*</span>
                        </label>
                        <div class="field-input flex items-center gap-2 px-3 py-2 rounded-xl border">
                            <i data-lucide="user" class="w-4 h-4 text-gray-400 shrink-0"></i>
                            <input v-model="nombre" @input="nombre = toUpperCase($event.target.value)" type="text" placeholder="Ej: xavier..."
                                class="bg-transparent outline-none text-sm w-full" />
                        </div>
                    </div>

                    <!-- Apellidos -->
                    <div class="flex flex-col gap-1">
                        <label class="text-xs font-medium uppercase tracking-widest field-label">
                            Apellidos <span class="field-required">*</span>
                        </label>
                        <div class="field-input flex items-center gap-2 px-3 py-2 rounded-xl border">
                            <i data-lucide="user" class="w-4 h-4 text-gray-400 shrink-0"></i>
                            <input v-model="apellido" @input="apellido = toUpperCase($event.target.value)" type="text" placeholder="Ej: Toapanta..."
                                class="bg-transparent outline-none text-sm w-full" />
                        </div>
                    </div>

                    <!-- Email -->
                    <div class="flex flex-col gap-1">
                        <label class="text-xs font-medium uppercase tracking-widest field-label">
                            Email <span class="field-required">*</span>
                        </label>
                        <div class="field-input flex items-center gap-2 px-3 py-2 rounded-xl border">
                            <i data-lucide="mail" class="w-4 h-4 text-gray-400 shrink-0"></i>
                            <input v-model="email" type="email" placeholder="Ej: xavierdev23@gmail.com"
                                class="bg-transparent outline-none text-sm w-full" />
                        </div>
                    </div>

                    <!-- Username -->
                    <div class="flex flex-col gap-1">
                        <label class="text-xs font-medium uppercase tracking-widest field-label">
                            Username <span class="field-required">*</span>
                        </label>
                        <div class="field-input flex items-center gap-2 px-3 py-2 rounded-xl border">
                            <i data-lucide="user" class="w-4 h-4 text-gray-400 shrink-0"></i>
                            <input v-model="username" type="text" placeholder="Ej: xavier_ec"
                                class="bg-transparent outline-none text-sm w-full" />
                        </div>
                        <p class="text-xs field-hint">Sin espacios, puede incluir guion bajo</p>
                    </div>

                    <!-- Contraseña -->
                    <div class="flex flex-col gap-1">
                        <label class="text-xs font-medium uppercase tracking-widest field-label">
                            Contraseña <span v-if="!idEdit" class="field-required">*</span>
                        </label>
                        <div class="field-input flex items-center gap-2 px-3 py-2 rounded-xl border">
                            <i data-lucide="lock" class="w-4 h-4 text-gray-400 shrink-0"></i>
                            <input v-model="password" :type="verPassword ? 'text' : 'password'"
                                :placeholder="idEdit ? 'Nueva contraseña (opcional)' : '••••••••'"
                                class="bg-transparent outline-none text-sm w-full" />
                            <button type="button" @click="verPassword = !verPassword" class="shrink-0 text-gray-400 hover:text-gray-200" :aria-label="verPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'">
                                <svg v-if="!verPassword" xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>
                                <svg v-else xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.4 10.4 0 0 1 12 5c6.5 0 10 7 10 7a17.7 17.7 0 0 1-2.17 3.19"/><path d="M6.61 6.61A17.5 17.5 0 0 0 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.39-1.61"/><line x1="2" y1="2" x2="22" y2="22"/></svg>
                            </button>
                        </div>
                        <p class="text-xs field-hint">Mínimo {{ MIN_PASSWORD }} caracteres</p>
                    </div>

                    <!-- Rol -->
                    <div class="flex flex-col gap-1">
                        <label class="text-xs font-medium uppercase tracking-widest field-label">
                            Rol <span class="field-required">*</span>
                        </label>
                        <div class="field-input flex items-center gap-2 px-3 py-2 rounded-xl border">
                            <i data-lucide="shield" class="w-4 h-4 text-gray-400 shrink-0"></i>
                            <select v-model="rol" class="bg-transparent outline-none text-sm w-full cursor-pointer" style="color:#9490b0;">
                                <option value="">Selecciona un rol</option>
                                <option v-for="r in rolesFiltrados" :key="r.id" :value="r.id">{{ r.nombre }}</option>
                            </select>
                        </div>
                    </div>

                    <!-- Activo -->
                    <div class="flex flex-col gap-1">
                        <label class="text-xs font-medium uppercase tracking-widest field-label">
                            Activo <span class="field-required">*</span>
                        </label>
                        <div class="field-input flex items-center gap-2 px-3 py-2 rounded-xl border">
                            <i data-lucide="sparkle" class="w-4 h-4 text-gray-400 shrink-0"></i>
                            <select v-model="activo" class="bg-transparent outline-none text-sm w-full cursor-pointer" style="color:#9490b0;">
                                <option value="">Selecciona el activo</option>
                                <option value="A">A</option>
                                <option value="I">I</option>
                            </select>
                        </div>
                    </div>

                    <!-- Sucursal: solo SUPERADMIN y GERENTE GENERAL -->
                    <div v-if="accesoGlobal && requiereSucursal" class="flex flex-col gap-1">
                        <label class="text-xs font-medium uppercase tracking-widest field-label">
                            Sucursal <span class="field-required">*</span>
                        </label>
                        <div class="field-input flex items-center gap-2 px-3 py-2 rounded-xl border">
                            <i data-lucide="store" class="w-4 h-4 text-gray-400 shrink-0"></i>
                            <select v-model="sucursal" class="bg-transparent outline-none text-sm w-full cursor-pointer" style="color:#9490b0;">
                                <option value="">Selecciona una sucursal</option>
                                <option v-for="s in sucursales" :key="s.id" :value="s.id">
                                    {{ s.nombre }} — {{ s.direccion }}
                                </option>
                            </select>
                        </div>
                    </div>

                </div>
            </div>

            <div class="modal-divider shrink-0"></div>

            <!-- Pie (fijo) -->
            <div class="shrink-0 flex items-center justify-end gap-3 px-6 py-4">
                <button @click="cerrarmodal" class="btn-cancel px-4 py-2 rounded-xl text-sm border">Cancelar</button>
                <button @click="guardar" class="btn-primary flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium">
                    <i data-lucide="save" class="btn-icon w-4 h-4"></i> {{ idEdit ? 'Actualizar' : 'Guardar' }}
                </button>
            </div>

        </div>
    </div>
</template>