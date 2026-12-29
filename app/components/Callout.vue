<template>
  <div v-if="!isClosed" class="c-callout" role="alert" aria-live="assertive">
    <button
      v-if="canClose"
      class="c-callout__button"
      @click="closeCallout"
      aria-label="Close"
    >
      <Icon name="mdi:close" />
    </button>
    <div class="c-callout__content">
      <slot></slot>
    </div>
  </div>
</template>

<script setup>

const { closeId, checkClosed, closeCallback } = defineProps({
  canClose: { type: Boolean, default: true },
  closeId: { type: String },
  // Receives the stored value and returns whether the callout should stay closed.
  checkClosed: { type: Function },
  // Returns the value to store when the user closes the callout.
  closeCallback: { type: Function },
});

// A cookie (not localStorage) so the server can read it too: the callout is
// rendered closed from the first paint instead of flashing and then hiding.
const closedValue = useCookie(`${closeId}-closed`, {
  maxAge: 60 * 60 * 24 * 2,
  sameSite: "lax",
});

const isClosed = computed(() =>
  checkClosed ? checkClosed(closedValue.value) : Boolean(closedValue.value)
);

const emit = defineEmits(["close"]);

const closeCallout = () => {
  closedValue.value = closeCallback ? closeCallback() : "true";
  emit("close");
};
</script>

<style lang="scss" scoped>
.c-callout {
  border: 1px solid #ccc;
  padding: 3rem;
  border-radius: 8px;
  background-color: #f9f9f9;
  position: relative;
  margin-bottom: 4rem;

  &__button {
    position: absolute;
    top: 1rem;
    right: 1rem;
    background-color: #e0e0e0;
    color: #333;
    border: none;
    border-radius: 50%;
    padding: 8px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;

    &:hover {
      background-color: #333;
      color: #e0e0e0;
    }
  }

  &__content {
    :deep(.c-card_grid__item.c-card_grid__item__deputy.c-card_grid__large) {
      margin-bottom: 0;
    }
  }
}
</style>
