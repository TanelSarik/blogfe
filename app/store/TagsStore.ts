import axios from "axios"

export const useTagsStore = defineStore('tagsStore', {
  state: () => ({
    tags: [] as any[],
    tag: null as any,
    errors: null as any
  }),

  actions: {
    async getTags() {
      try {
        let res = await axios.get("http://localhost:8000/api/tags");
        this.tags = res.data;
      } catch (err: any) {
        console.log(err);
      }
    },

    async getTag(id: number) {
      try {
        let res = await axios.get("http://localhost:8000/api/tags/" + id);
        this.tag = res.data;
      } catch (err: any) {
        console.log(err);
      }
    },

    async createTag(name: string) {
      try {
        let res = await axios.post("http://localhost:8000/api/admin/tags", {
          name
        });
        this.tags.push(res.data);
        this.errors = null;
      } catch (err: any) {
        this.errors = err.response.data.errors;
      }
    },

    async updateTag(id: number, name: string) {
      try {
        let res = await axios.patch(
          "http://localhost:8000/api/admin/tags/" + id,
          { name }
        );

        this.tags = this.tags.map((t: any) =>
          t.id === id ? res.data : t
        );

        this.errors = null;
      } catch (err: any) {
        this.errors = err.response.data.errors;
      }
    },

    async deleteTag(id: number) {
      try {
        await axios.delete("http://localhost:8000/api/admin/tags/" + id);

        this.tags = this.tags.filter((t: any) => t.id !== id);

        this.errors = null;
      } catch (err: any) {
        this.errors = err.response.data.errors;
      }
    }
  }
});