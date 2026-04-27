import { reactive } from 'vue'

export const cart = reactive({
  items: [] as any[],

  add(product: any) {
    this.items.push(product)
  },
  remove(id: number) {
    this.items = this.items.filter(item => item.id !== id)
  }
})