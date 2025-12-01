<template>
  <div class="p-10">
    <h1 class="text-3xl font-bold mb-6">Tags CRUD</h1>

    <div class="flex gap-3 mb-5">
      <input
        v-model="newTag"
        placeholder="Uus tag..."
        class="border px-3 py-2 rounded"
      />

      <button 
        @click="create" 
        class="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Lisa
      </button>
    </div>

    <table class="w-full border-collapse">
      <tr v-for="tag in tagsStore.tags" :key="tag.id" class="border-b">
        <td class="p-2">
          <input 
            v-model="tag.name"
            @change="update(tag)"
            class="border px-2 py-1 rounded w-full"
          />
        </td>

        <td class="p-2 w-32 text-right">
          <button 
            @click="remove(tag.id)"
            class="bg-red-600 text-white px-3 py-1 rounded"
          >
            Kustuta
          </button>
        </td>
      </tr>
    </table>

  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useTagsStore } from "@/store/tags";

const tagsStore = useTagsStore();
const newTag = ref("");

onMounted(() => tagsStore.getTags());

const create = () => {
  if (!newTag.value.trim()) return;
  tagsStore.createTag({ name: newTag.value });
  newTag.value = "";
  tagsStore.getTags();
};

const update = (tag) => {
  tagsStore.updateTag(tag.id, { name: tag.name });
};

const remove = (id) => {
  tagsStore.deleteTag(id);
  tagsStore.getTags();
};
</script>
