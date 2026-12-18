<script setup>
import { ref, watch, onMounted, computed } from 'vue'
import '../assets/css/rolModal.css'
import { useNotificationStore } from '../stores/toastNotify'
import { toUpperCase } from '../helper/textHelper'
import { setupLucide } from '../assets/js/lucide'
import { soloTelefono, validarTelefono, normalizarTelefono, separarTelefono } from '../helper/inputHelper'
import api from '../api/axios'

const emit = defineEmits(['close', 'save', 'update'])
const notif = useNotificationStore()
const direccion = ref('')
const encargado = ref('')
const telefono = ref('')
const activo = ref('')
const nombre = ref('')
const email = ref('')

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
onMounted(() => {
    setupLucide()
})
const props = defineProps({
    sucursal: Object,
    codigo: {type: String, default: ''}
})

const codigoMostrado = computed(() => props.sucursal?.codigo || props.codigo)

const idEdit = computed(() => props.sucursal?.id ?? null)

function guardar() {
    const emailLimpio = email.value.trim().toLowerCase()

    if (!nombre || !direccion.value || !telefono.value || !activo.value || !encargado.value) {
        notif.notify('Campos obligatorios', 'warning');
        return;
    }

    if (!EMAIL_REGEX.test(emailLimpio)){
        notif.notify('Ingrese un correo electronico')
    }

    const data = {
        codigo: codigoMostrado.value,
        nombre: nombre.value,
        direccion: direccion.value,
        telefono: normalizarTelefono(telefono.value),
        email: emailLimpio,
        encargado: encargado.value,
        estado: activo.value,
    }

    if (props.sucursal) {
        emit('update', { id: props.sucursal.id, ...data })
    } else {
        emit('save', data)
    }
}

watch(() => props.sucursal, (s) => {
    if (s) {
        email.value = s.email ?? ''
        nombre.value = s.nombre ?? ''
        direccion.value = s.direccion ?? ''
        telefono.value = separarTelefono(s.telefono)
        encargado.value = s.encargado ?? ''
        activo.value = s.estado ?? ''
    } else {
        email.value = ''
        nombre.value = ''
        direccion.value = ''
        telefono.value = ''
        encargado.value = ''
        activo.value = 'A'
    }
}, { immediate: true })

function cerrarmodal() {
    emit('close')
}
</script>
<template>
    <div class="modal-backdrop fixed inset-0 flex items-center justify-center z-50 px-4">
        <div class="modal-box rounded-2xl border p-6 flex flex-col gap-5 w-full" style="max-width: 720px;">
            
            <!-- Cabecera -->
            <div class="flex items-center justify-between">
                <div class="flex flex-col gap-0.5">
                    <h2 class="text-base font-semibold modal-title">{{ idEdit ? 'Editar Sucursal' : 'Nuevo Sucursal' }}</h2>
                    <p class="text-xs modal-sub">Completa los campos para {{ idEdit ? 'editar el sucursal' : 'crear el sucursal' }}</p>
                </div>
                <button @click="cerrarmodal"
                    class="modal-close w-8 h-8 rounded-lg flex items-center justify-center text-sm border">✕</button>
            </div>

            <div class="modal-divider"></div>

            <!-- Campos -->
            <div class="flex flex-col gap-4 flex-1">

                <!-- Nombres -->
                <div class="grid grid-cols-2 gap-3">
                <div class="flex flex-col gap-1.5">
                    <label class="text-xs font-medium uppercase tracking-widest field-label">
                        Nombres <span class="field-required">*</span>
                    </label>
                    <div class="field-input flex items-center gap-2 px-3 py-2.5 rounded-xl border">
                        <i data-lucide="user" class="w-4 h-4 text-gray-400 shrink-0"></i>
                        <input v-model="nombre" @input="nombre = toUpperCase($event.target.value)" type="text" placeholder="Ej: xavier..."
                            class="bg-transparent outline-none text-sm w-full" />
                    </div>
                    <p class="text-xs field-hint">Nombres completos del sucrsal</p>
                </div>
                <!-- Codigo -->
                <div class="flex flex-col gap-1.5">
                    <label class="text-xs font-medium uppercase tracking-widest field-label">
                        Codigo <span class="field-required">*</span>
                    </label>
                    <div class="field-input flex items-center gap-2 px-3 py-2.5 rounded-xl border">
                        <i data-lucide="code" class="w-4 h-4 text-gray-400 shrink-0"></i>
                        <input :value="codigoMostrado" type="text" placeholder="Ej: Toapanta..." readonly disabled
                            class="bg-transparent outline-none text-sm w-full" />
                    </div>
                    <p class="text-xs field-hint">generado automaticamente, no editable</p>
                </div>
                </div>
                <div class="grid grid-cols-2 gap-3">
                <!-- email -->
                <div class="flex flex-col gap-1.5">
                    <label class="text-xs font-medium uppercase tracking-widest field-label">
                        Email <span class="field-required">*</span>
                    </label>
                    <div class="field-input flex items-center gap-2 px-3 py-2.5 rounded-xl border">
                        <i data-lucide="mail" class="w-4 h-4 text-gray-400 shrink-0"></i>
                        <input v-model="email" type="email" placeholder="Ej: xavierdev23@gmail.com"
                            class="bg-transparent outline-none text-sm w-full" />
                    </div>
                    <p class="text-xs field-hint">Sin espacios y correo valido</p>
                </div>
                <!-- Direccion -->
                <div class="flex flex-col gap-1.5">
                    <label class="text-xs font-medium uppercase tracking-widest field-label">
                        Direccion <span class="field-required">*</span>
                    </label>
                    <div class="field-input flex items-center gap-2 px-3 py-2.5 rounded-xl border">
                        <i data-lucide="map-pin-house" class="w-4 h-4 text-gray-400 shrink-0"></i>
                        <input v-model="direccion" type="text" placeholder="Ej: xavier_ec" class="bg-transparent outline-none text-sm w-full" />
                    </div>
                    <p class="text-xs field-hint">Direccion de su sector o la calle</p>
                </div>
                </div>
                <!-- Telefono -->
                <div class="flex flex-col gap-1.5">
                    <label class="text-xs font-medium uppercase tracking-widest field-label">
                        Telefono <span class="field-required">*</span>
                    </label>
                    <div class="field-input flex items-center gap-2 px-3 py-2.5 rounded-xl border">
                       <i data-lucide="phone" class="w-4 h-4 text-gray-400 shrink-0"></i>
                       <span class="text-sm shrink-0" style="color:#9490b0;">+593</span>
                       <input v-model="telefono" @input="telefono = soloTelefono($event.target.value)" type="tel" inputmode="numeric" maxlength="10" placeholder="0997712345" class="bg-transparent outline-none text-sm w-full" />
                    </div>
                    <p class="text-xs field-hint">Solo números, con o sin el 0 inicial</p>
                </div>

                <!-- Rol -->
                <div class="grid grid-cols-2 gap-3">
                <div class="flex flex-col gap-1.5">
                    <label class="text-xs font-medium uppercase tracking-widest field-label">
                        Encargado <span class="field-required">*</span>
                    </label>
                    <div class="field-input flex items-center gap-2 px-3 py-2.5 rounded-xl border">
                        <i data-lucide="book-open-check" class="w-4 h-4 text-gray-400 shrink-0"></i>
                        <input v-model="encargado" type="text" placeholder="Ej: xavier_ec" class="bg-transparent outline-none text-sm w-full" />
                    </div>
                </div>
                <div class="flex flex-col gap-1.5">
                    <label class="text-xs font-medium uppercase tracking-widest field-label">
                        ACTIVO <span class="field-required">*</span>
                    </label>
                    <div class="field-input flex items-center gap-2 px-3 py-2.5 rounded-xl border">
                        <i data-lucide="sparkle" class="w-4 h-4 text-gray-400 shrink-0"></i>
                        <select v-model="activo" class="bg-transparent outline-none text-sm w-full cursor-pointer" style="color:#9490b0;">
                            <option value="">Selecciona el activo</option>
                            <option value="A">A</option>
                            <option value="I">I</option>
                        </select>
                    </div>
                </div>
                </div>
            </div>

            <div class="modal-divider"></div>

            <!-- Footer -->
            <div class="flex items-center justify-end gap-3">
                <button @click="cerrarmodal" class="btn-cancel px-4 py-2 rounded-xl text-sm border">Cancelar</button>
                <button @click="guardar" class="btn-primary flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium">
                    <i data-lucide="save" class="btn-icon w-4 h-4"></i> {{ idEdit ? 'Actualizar' : 'Guardar' }}
                </button>
            </div>

        </div>
    </div>
</template>