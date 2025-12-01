<template>
  <div>
    <h2 class="font-semibold mb-2">Tags</h2>

    <div class="flex gap-2 flex-wrap">
      <button
        v-for="tag in tagsStore.tags"
        :key="tag.id"
        @click="toggle(tag.id)"
        :class="[
          'px-3 py-1 rounded border cursor-pointer',
          modelValue.includes(tag.id)
            ? 'bg-blue-600 text-white'
            : 'bg-white'
        ]"
      >
        {{ tag.name }}
      </button>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from "vue";
import { useTagsStore } from "@/store/tags";

const tagsStore = useTagsStore();

const props = defineProps({
  modelValue: Array
});
const emit = defineEmits(["update:modelValue"]);

onMounted(() => tagsStore.getTags());

function toggle(id) {
  const selected = props.modelValue.includes(id)
    ? props.modelValue.filter(t => t !== id)
    : [...props.modelValue, id];
    
  emit("update:modelValue", selected);
}
</script>