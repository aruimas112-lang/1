import React, { useState, useEffect } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./ui/tabs";
import { Checkbox } from "./ui/checkbox";
import { Card, CardContent } from "./ui/card";
import { Plus, Trash2, Edit3, MoreHorizontal, Calendar, CheckCircle2 } from "lucide-react";
import { mockData, saveMockData } from "../utils/mockData";
import { format } from "date-fns";

const ShoppingListApp = () => {
  const [categories, setCategories] = useState([]);
  const [items, setItems] = useState([]);
  const [activeCategory, setActiveCategory] = useState("All");
  const [newItemText, setNewItemText] = useState("");
  const [newCategoryName, setCategoryName] = useState("");
  const [editingCategory, setEditingCategory] = useState(null);
  const [showAddItemDialog, setShowAddItemDialog] = useState(false);
  const [showAddCategoryDialog, setShowAddCategoryDialog] = useState(false);

  useEffect(() => {
    const data = mockData.getData();
    setCategories(data.categories);
    setItems(data.items);
  }, []);

  const saveData = (newCategories, newItems) => {
    mockData.saveData({ categories: newCategories, items: newItems });
  };

  const addCategory = () => {
    if (newCategoryName.trim()) {
      const newCategory = {
        id: Date.now().toString(),
        name: newCategoryName.trim(),
        color: `hsl(${Math.random() * 360}, 65%, 55%)`
      };
      const updatedCategories = [...categories, newCategory];
      setCategories(updatedCategories);
      saveData(updatedCategories, items);
      setCategoryName("");
      setShowAddCategoryDialog(false);
    }
  };

  const deleteCategory = (categoryId) => {
    const updatedCategories = categories.filter(cat => cat.id !== categoryId);
    const updatedItems = items.filter(item => item.categoryId !== categoryId);
    setCategories(updatedCategories);
    setItems(updatedItems);
    saveData(updatedCategories, updatedItems);
    if (activeCategory === categoryId) {
      setActiveCategory("All");
    }
  };

  const renameCategory = (categoryId, newName) => {
    const updatedCategories = categories.map(cat => 
      cat.id === categoryId ? { ...cat, name: newName.trim() } : cat
    );
    setCategories(updatedCategories);
    saveData(updatedCategories, items);
    setEditingCategory(null);
  };

  const addItem = () => {
    if (newItemText.trim() && activeCategory !== "All") {
      const newItem = {
        id: Date.now().toString(),
        text: newItemText.trim(),
        completed: false,
        categoryId: activeCategory,
        createdAt: new Date().toISOString(),
        completedAt: null
      };
      const updatedItems = [...items, newItem];
      setItems(updatedItems);
      saveData(categories, updatedItems);
      setNewItemText("");
      setShowAddItemDialog(false);
    }
  };

  const toggleItem = (itemId) => {
    const updatedItems = items.map(item => 
      item.id === itemId 
        ? { 
            ...item, 
            completed: !item.completed,
            completedAt: !item.completed ? new Date().toISOString() : null
          }
        : item
    );
    setItems(updatedItems);
    saveData(categories, updatedItems);
  };

  const deleteItem = (itemId) => {
    const updatedItems = items.filter(item => item.id !== itemId);
    setItems(updatedItems);
    saveData(categories, updatedItems);
  };

  const getFilteredItems = () => {
    if (activeCategory === "All") {
      return items;
    }
    return items.filter(item => item.categoryId === activeCategory);
  };

  const getCategoryColor = (categoryId) => {
    const category = categories.find(cat => cat.id === categoryId);
    return category ? category.color : "hsl(150, 65%, 55%)";
  };

  const completedItems = getFilteredItems().filter(item => item.completed);
  const pendingItems = getFilteredItems().filter(item => !item.completed);

  return (
    <div className="min-h-screen bg-gray-900 text-white">

      {/* Header */}
      <div className="p-4 border-b border-gray-800">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-semibold">Shopping Lists</h1>
          <Dialog open={showAddCategoryDialog} onOpenChange={setShowAddCategoryDialog}>
            <DialogTrigger asChild>
              <Button variant="ghost" size="sm">
                <Plus className="h-4 w-4 mr-1" />
                Category
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-gray-800 border-gray-700">
              <DialogHeader>
                <DialogTitle>Add New Category</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <Input
                  placeholder="Category name"
                  value={newCategoryName}
                  onChange={(e) => setCategoryName(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && addCategory()}
                  className="bg-gray-700 border-gray-600"
                />
                <div className="flex gap-2">
                  <Button onClick={addCategory} disabled={!newCategoryName.trim()}>
                    Add Category
                  </Button>
                  <Button variant="outline" onClick={() => setShowAddCategoryDialog(false)}>
                    Cancel
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Category Tabs */}
        <div className="flex overflow-x-auto gap-2 pb-2">
          <button
            className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
              activeCategory === "All" 
                ? "bg-blue-600 text-white hover:bg-blue-700" 
                : "bg-gray-700 text-gray-300 hover:bg-gray-600"
            }`}
            onClick={() => setActiveCategory("All")}
          >
            All
          </button>
          {categories.map(category => (
            <div key={category.id} className="flex items-center gap-1">
              <button
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  activeCategory === category.id 
                    ? "bg-blue-600 text-white hover:bg-blue-700" 
                    : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                }`}
                onClick={() => {
                  setActiveCategory(category.id);
                  console.log("Active category set to:", category.id);
                }}
              >
                {editingCategory === category.id ? (
                  <input
                    defaultValue={category.name}
                    className="bg-transparent border-none outline-none text-white w-20"
                    onBlur={(e) => renameCategory(category.id, e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        renameCategory(category.id, e.target.value);
                      }
                    }}
                    autoFocus
                  />
                ) : (
                  category.name
                )}
              </button>
              <div className="flex gap-1">
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-6 w-6 p-0 hover:bg-gray-600"
                  onClick={() => setEditingCategory(category.id)}
                >
                  <Edit3 className="h-3 w-3" />
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-6 w-6 p-0 hover:bg-red-600"
                  onClick={() => deleteCategory(category.id)}
                >
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-6">
        {/* Pending Items */}
        {pendingItems.length > 0 && (
          <div className="space-y-3">
            {pendingItems.map(item => (
              <Card key={item.id} className="bg-gray-800 border-gray-700">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 flex-1">
                      {activeCategory === "All" && (
                        <div
                          className="w-3 h-3 rounded-full flex-shrink-0"
                          style={{ backgroundColor: getCategoryColor(item.categoryId) }}
                        />
                      )}
                      <Checkbox
                        checked={item.completed}
                        onCheckedChange={() => toggleItem(item.id)}
                        className="border-gray-600"
                      />
                      <span className="text-white">{item.text}</span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => deleteItem(item.id)}
                      className="hover:bg-red-600 hover:text-white"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Completed Items */}
        {completedItems.length > 0 && (
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-gray-400">
              <CheckCircle2 className="h-5 w-5" />
              <span className="font-medium">Completed</span>
            </div>
            <div className="space-y-3">
              {completedItems.map(item => (
                <Card key={item.id} className="bg-gray-800 border-gray-700 opacity-75">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 flex-1">
                        {activeCategory === "All" && (
                          <div
                            className="w-3 h-3 rounded-full flex-shrink-0"
                            style={{ backgroundColor: getCategoryColor(item.categoryId) }}
                          />
                        )}
                        <Checkbox
                          checked={item.completed}
                          onCheckedChange={() => toggleItem(item.id)}
                          className="border-gray-600"
                        />
                        <div className="flex flex-col">
                          <span className="text-gray-400 line-through">{item.text}</span>
                          {item.completedAt && (
                            <span className="text-xs text-red-400">
                              {format(new Date(item.completedAt), "MM-dd")}
                            </span>
                          )}
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => deleteItem(item.id)}
                        className="hover:bg-red-600 hover:text-white"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {getFilteredItems().length === 0 && (
          <div className="text-center text-gray-500 py-12">
            <Calendar className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No items in this list</p>
            <p className="text-sm">Add some items to get started</p>
          </div>
        )}
      </div>

      {/* Floating Add Button */}
      {activeCategory && activeCategory !== "All" && (
        <Dialog open={showAddItemDialog} onOpenChange={setShowAddItemDialog}>
          <DialogTrigger asChild>
            <button
              className="fixed bottom-8 right-8 h-16 w-16 rounded-full bg-blue-600 hover:bg-blue-700 shadow-2xl z-50 flex items-center justify-center transition-all hover:scale-105"
              onClick={() => console.log("Add button clicked")}
            >
              <Plus className="h-8 w-8 text-white" />
            </button>
          </DialogTrigger>
          <DialogContent className="bg-gray-800 border-gray-700">
            <DialogHeader>
              <DialogTitle>Add New Item</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <Input
                placeholder="What do you need to buy?"
                value={newItemText}
                onChange={(e) => setNewItemText(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addItem()}
                className="bg-gray-700 border-gray-600"
              />
              <div className="flex gap-2">
                <Button onClick={addItem} disabled={!newItemText.trim()}>
                  Add Item
                </Button>
                <Button variant="outline" onClick={() => setShowAddItemDialog(false)}>
                  Cancel
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
};

export default ShoppingListApp;