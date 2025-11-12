import { makeAutoObservable } from 'mobx';

interface Item {
  id: string;
}

/** Don't modify this model! */
export class DashboardViewModel {
  items: Item[] = [];

  constructor() {
    makeAutoObservable(this);
  }

  addItem() {
    this.items.push({ id: `${Math.random()}` });
  }

  removeItem(id: string) {
    const index = this.items.findIndex((t) => t.id === id);
    if (index < 0) return;
    this.items.splice(index, 1);
  }

  onAddClick = () => {
    this.addItem();
  };

  onRemoveClick = (id: string) => {
    this.removeItem(id);
  };
}
