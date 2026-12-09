<script setup lang="ts">
import { reactive, ref } from 'vue'
import { profileData } from '@/data/profile'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseIcon from '@/components/ui/BaseIcon.vue'
import SectionHeader from '@/components/ui/SectionHeader.vue'

const copiedEmail = ref(false)
const formSubmitted = ref(false)

const form = reactive({
  name: '',
  subject: '',
  message: '',
})

async function copyEmail(): Promise<void> {
  try {
    await navigator.clipboard.writeText(profileData.email)
    copiedEmail.value = true
    window.setTimeout(() => {
      copiedEmail.value = false
    }, 2200)
  } catch {
    // Fallback for restricted clipboard contexts
    const input = document.createElement('input')
    input.value = profileData.email
    document.body.appendChild(input)
    input.select()
    document.execCommand('copy')
    document.body.removeChild(input)
    copiedEmail.value = true
    window.setTimeout(() => {
      copiedEmail.value = false
    }, 2200)
  }
}

function handleSubmit(): void {
  const subjectText = form.subject.trim() || `Contato via Portfólio — ${form.name.trim()}`
  const bodyLines = [
    `Olá Matheus,`,
    '',
    form.message.trim(),
    '',
    `Enviado por: ${form.name.trim()}`,
  ]
  const mailtoUrl = `mailto:${profileData.email}?subject=${encodeURIComponent(
    subjectText,
  )}&body=${encodeURIComponent(bodyLines.join('\n'))}`

  formSubmitted.value = true
  window.location.href = mailtoUrl
}
</script>

<template>
  <section id="contato" class="section section--alt">
    <div class="container">
      <SectionHeader
        index="06"
        eyebrow="Contato"
        title="Vamos conversar sobre projetos ou oportunidades"
        subtitle="Fique à vontade para entrar em contato por e-mail, WhatsApp ou GitHub, ou enviar uma mensagem rápida pelo formulário."
      />

      <div class="contact__grid">
        <div class="contact__channels">
          <article class="channel-card surface-card">
            <div class="channel-card__icon">
              <BaseIcon name="mail" :size="20" />
            </div>
            <div class="channel-card__info">
              <span class="channel-card__label mono">E-mail</span>
              <a :href="`mailto:${profileData.email}`" class="channel-card__value">
                {{ profileData.email }}
              </a>
            </div>
            <button
              type="button"
              class="channel-card__action"
              :aria-label="copiedEmail ? 'E-mail copiado' : 'Copiar e-mail'"
              @click="copyEmail"
            >
              <BaseIcon :name="copiedEmail ? 'check' : 'copy'" :size="15" />
              <span>{{ copiedEmail ? 'Copiado!' : 'Copiar' }}</span>
            </button>
          </article>

          <article class="channel-card surface-card">
            <div class="channel-card__icon">
              <BaseIcon name="phone" :size="20" />
            </div>
            <div class="channel-card__info">
              <span class="channel-card__label mono">Telefone / WhatsApp</span>
              <a :href="profileData.phoneHref" class="channel-card__value">
                {{ profileData.phoneDisplay }}
              </a>
            </div>
            <a
              :href="profileData.whatsappHref"
              target="_blank"
              rel="noopener noreferrer"
              class="channel-card__action"
            >
              <span>WhatsApp</span>
              <BaseIcon name="arrow-up-right" :size="15" />
            </a>
          </article>

          <article class="channel-card surface-card">
            <div class="channel-card__icon">
              <BaseIcon name="github" :size="20" />
            </div>
            <div class="channel-card__info">
              <span class="channel-card__label mono">GitHub</span>
              <a
                :href="profileData.githubUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="channel-card__value"
              >
                {{ profileData.githubHandle }}
              </a>
            </div>
            <a
              :href="profileData.githubUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="channel-card__action"
            >
              <span>Perfil</span>
              <BaseIcon name="arrow-up-right" :size="15" />
            </a>
          </article>

          <article class="channel-card surface-card">
            <div class="channel-card__icon">
              <BaseIcon name="map-pin" :size="20" />
            </div>
            <div class="channel-card__info">
              <span class="channel-card__label mono">Localização</span>
              <p class="channel-card__value">{{ profileData.location }}</p>
            </div>
          </article>
        </div>

        <form class="contact__form surface-card" @submit.prevent="handleSubmit">
          <h3 class="contact__form-title">Enviar mensagem rápida</h3>
          <p class="contact__form-hint">
            Preencha os campos abaixo para abrir seu cliente de e-mail com a mensagem pronta.
          </p>

          <div class="form-field">
            <label for="contact-name" class="form-field__label">Seu nome</label>
            <input
              id="contact-name"
              v-model="form.name"
              type="text"
              required
              autocomplete="name"
              placeholder="Ex.: Ana Silva"
              class="form-field__control"
            />
          </div>

          <div class="form-field">
            <label for="contact-subject" class="form-field__label">Assunto</label>
            <input
              id="contact-subject"
              v-model="form.subject"
              type="text"
              required
              placeholder="Ex.: Oportunidade Full Stack C# / Vue"
              class="form-field__control"
            />
          </div>

          <div class="form-field">
            <label for="contact-message" class="form-field__label">Mensagem</label>
            <textarea
              id="contact-message"
              v-model="form.message"
              rows="4"
              required
              placeholder="Conte brevemente sobre o projeto, vaga ou dúvida..."
              class="form-field__control form-field__textarea"
            />
          </div>

          <div class="contact__form-footer">
            <BaseButton type="submit" variant="primary" size="md">
              <BaseIcon name="send" :size="16" />
              <span>Abrir e-mail pronto</span>
            </BaseButton>
            <p v-if="formSubmitted" class="contact__feedback mono" role="status">
              Cliente de e-mail acionado para {{ profileData.email }}.
            </p>
          </div>
        </form>
      </div>
    </div>
  </section>
</template>

<style scoped>
.contact__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-6);
  align-items: start;
}

@media (min-width: 900px) {
  .contact__grid {
    grid-template-columns: 1fr 1.08fr;
    gap: var(--space-8);
  }
}

.contact__channels {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.channel-card {
  padding: var(--space-4) var(--space-5);
  display: flex;
  align-items: center;
  gap: var(--space-4);
  flex-wrap: wrap;
}

.channel-card__icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: var(--radius-md);
  background-color: var(--accent-primary-soft);
  color: var(--accent-primary);
  border: 1px solid var(--accent-primary-border);
  flex-shrink: 0;
}

.channel-card__info {
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1;
  min-width: 170px;
}

.channel-card__label {
  font-size: 0.72rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--text-muted);
}

.channel-card__value {
  font-size: var(--text-sm);
  font-weight: 600;
  color: var(--text-primary);
  word-break: break-word;
}

a.channel-card__value:hover {
  color: var(--accent-primary);
}

.channel-card__action {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.42rem 0.78rem;
  border-radius: var(--radius-full);
  border: 1px solid var(--border-subtle);
  background-color: var(--bg-secondary);
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--text-secondary);
  transition:
    color var(--duration-fast) var(--ease-out),
    border-color var(--duration-fast) var(--ease-out);
}

.channel-card__action:hover {
  color: var(--accent-primary);
  border-color: var(--accent-primary-border);
}

.contact__form {
  padding: clamp(1.4rem, 3vw, 2rem);
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
}

.contact__form-title {
  font-family: var(--font-display);
  font-size: var(--text-h3);
  font-weight: 700;
  color: var(--text-primary);
}

.contact__form-hint {
  margin-top: calc(var(--space-2) * -1);
  font-size: var(--text-sm);
  color: var(--text-secondary);
}

.form-field {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.form-field__label {
  font-size: var(--text-xs);
  font-weight: 600;
  color: var(--text-secondary);
}

.form-field__control {
  width: 100%;
  padding: 0.72rem 0.9rem;
  border-radius: var(--radius-md);
  border: 1px solid var(--border-subtle);
  background-color: var(--bg-secondary);
  color: var(--text-primary);
  font-size: var(--text-sm);
  transition:
    border-color var(--duration-fast) var(--ease-out),
    background-color var(--duration-fast) var(--ease-out);
}

.form-field__control:focus {
  outline: none;
  border-color: var(--accent-primary);
  background-color: var(--bg-surface);
}

.form-field__textarea {
  resize: vertical;
  min-height: 108px;
}

.contact__form-footer {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3);
  margin-top: var(--space-2);
}

.contact__feedback {
  font-size: var(--text-xs);
  color: var(--accent-primary);
}
</style>
