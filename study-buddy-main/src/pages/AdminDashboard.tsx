import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import {
  fetchCategories,
  fetchMenuItems,
  createCategory,
  updateCategory,
  createMenuItem,
  updateMenuItem,
  softDeleteMenuItem,
  uploadImage,
  type MenuCategory,
  type MenuItem,
} from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { LogOut, Plus, Pencil, Trash2, Search } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_, session) => {
      if (!session) {
        navigate("/admin");
      } else {
        setUser(session.user);
      }
    });
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) navigate("/admin");
      else setUser(session.user);
    });
    return () => subscription.unsubscribe();
  }, [navigate]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate("/admin");
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="font-display text-xl font-bold text-primary">
              Graze <span className="text-gold">&</span> Grain
            </h1>
            <p className="text-muted-foreground text-xs">{user.email}</p>
          </div>
          <Button variant="outline" size="sm" onClick={handleLogout}>
            <LogOut size={14} className="mr-1" /> Logout
          </Button>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="categories">
          <TabsList className="mb-6">
            <TabsTrigger value="categories">Categories</TabsTrigger>
            <TabsTrigger value="items">Menu Items</TabsTrigger>
          </TabsList>

          <TabsContent value="categories">
            <CategoryManager />
          </TabsContent>

          <TabsContent value="items">
            <MenuItemManager />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

// ─── Category Manager ────────────────────────────────────

function CategoryManager() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [newName, setNewName] = useState("");
  const [newOrder, setNewOrder] = useState("");

  const { data: categories, isLoading } = useQuery({
    queryKey: ["admin-categories"],
    queryFn: fetchCategories,
  });

  const addMutation = useMutation({
    mutationFn: () => createCategory(newName, parseInt(newOrder)),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-categories"] });
      setNewName("");
      setNewOrder("");
      toast({ title: "Category created" });
    },
    onError: (e: any) => toast({ title: "Error", description: e.message, variant: "destructive" }),
  });

  const toggleMutation = useMutation({
    mutationFn: ({ id, is_active }: { id: number; is_active: boolean }) =>
      updateCategory(id, { is_active }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin-categories"] }),
  });

  return (
    <div>
      <div className="flex items-end gap-3 mb-6 flex-wrap">
        <div>
          <Label>Name</Label>
          <Input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Category name" />
        </div>
        <div>
          <Label>Display Order</Label>
          <Input type="number" value={newOrder} onChange={(e) => setNewOrder(e.target.value)} placeholder="1" />
        </div>
        <Button
          onClick={() => addMutation.mutate()}
          disabled={!newName || !newOrder || addMutation.isPending}
          className="bg-primary text-primary-foreground"
        >
          <Plus size={14} className="mr-1" /> Add Category
        </Button>
      </div>

      <div className="border border-border rounded-lg overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted">
            <tr>
              <th className="text-left p-3 font-semibold">Name</th>
              <th className="text-left p-3 font-semibold">Slug</th>
              <th className="text-left p-3 font-semibold">Order</th>
              <th className="text-left p-3 font-semibold">Active</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr><td colSpan={4} className="p-4 text-center text-muted-foreground">Loading...</td></tr>
            ) : categories?.map((cat) => (
              <tr key={cat.id} className="border-t border-border">
                <td className="p-3 font-medium">{cat.name}</td>
                <td className="p-3 text-muted-foreground">{cat.slug}</td>
                <td className="p-3">{cat.display_order}</td>
                <td className="p-3">
                  <Switch
                    checked={cat.is_active}
                    onCheckedChange={(checked) => toggleMutation.mutate({ id: cat.id, is_active: checked })}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Menu Item Manager ───────────────────────────────────

function MenuItemManager() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState<string>("");
  const [page, setPage] = useState(1);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editItem, setEditItem] = useState<MenuItem | null>(null);

  const { data: categories } = useQuery({
    queryKey: ["admin-categories"],
    queryFn: fetchCategories,
  });

  const { data: result, isLoading } = useQuery({
    queryKey: ["admin-items", filterCat, search, page],
    queryFn: () =>
      fetchMenuItems({
        category_id: filterCat ? parseInt(filterCat) : undefined,
        search,
        page,
        limit: 10,
      }),
  });

  const deleteMutation = useMutation({
    mutationFn: softDeleteMenuItem,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["admin-items"] });
      toast({ title: "Item deleted" });
    },
  });

  const toggleAvailMutation = useMutation({
    mutationFn: ({ id, is_available }: { id: number; is_available: boolean }) =>
      updateMenuItem(id, { is_available }),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["admin-items"] }),
  });

  const openCreate = () => {
    setEditItem(null);
    setDialogOpen(true);
  };

  const openEdit = (item: MenuItem) => {
    setEditItem(item);
    setDialogOpen(true);
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-6 flex-wrap">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={16} />
          <Input
            className="pl-9"
            placeholder="Search items..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          />
        </div>
        <Select value={filterCat} onValueChange={(v) => { setFilterCat(v === "all" ? "" : v); setPage(1); }}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Categories</SelectItem>
            {categories?.map((c) => (
              <SelectItem key={c.id} value={c.id.toString()}>{c.name}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button onClick={openCreate} className="bg-primary text-primary-foreground">
          <Plus size={14} className="mr-1" /> Add Item
        </Button>
      </div>

      <div className="border border-border rounded-lg overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-muted">
            <tr>
              <th className="text-left p-3 font-semibold">Name</th>
              <th className="text-left p-3 font-semibold hidden md:table-cell">Category</th>
              <th className="text-left p-3 font-semibold">Price</th>
              <th className="text-left p-3 font-semibold">Available</th>
              <th className="text-left p-3 font-semibold hidden sm:table-cell">Featured</th>
              <th className="text-left p-3 font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr><td colSpan={6} className="p-4 text-center text-muted-foreground">Loading...</td></tr>
            ) : result?.data.length === 0 ? (
              <tr><td colSpan={6} className="p-4 text-center text-muted-foreground">No items found.</td></tr>
            ) : result?.data.map((item) => (
              <tr key={item.id} className="border-t border-border">
                <td className="p-3 font-medium">{item.name}</td>
                <td className="p-3 text-muted-foreground hidden md:table-cell">
                  {item.menu_categories?.name || "—"}
                </td>
                <td className="p-3">₹{Number(item.price).toFixed(0)}</td>
                <td className="p-3">
                  <Switch
                    checked={item.is_available}
                    onCheckedChange={(checked) =>
                      toggleAvailMutation.mutate({ id: item.id, is_available: checked })
                    }
                  />
                </td>
                <td className="p-3 hidden sm:table-cell">
                  {item.is_featured && <Badge className="bg-gold text-charcoal text-xs">Featured</Badge>}
                </td>
                <td className="p-3">
                  <div className="flex gap-1">
                    <Button variant="ghost" size="sm" onClick={() => openEdit(item)}>
                      <Pencil size={14} />
                    </Button>
                    <Button variant="ghost" size="sm" onClick={() => deleteMutation.mutate(item.id)}>
                      <Trash2 size={14} className="text-destructive" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {result && result.meta.totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-4">
          <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage(p => p - 1)}>Prev</Button>
          <span className="text-sm text-muted-foreground py-2">Page {page} of {result.meta.totalPages}</span>
          <Button variant="outline" size="sm" disabled={page >= result.meta.totalPages} onClick={() => setPage(p => p + 1)}>Next</Button>
        </div>
      )}

      <MenuItemDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        item={editItem}
        categories={categories || []}
      />
    </div>
  );
}

// ─── Menu Item Dialog ────────────────────────────────────

function MenuItemDialog({
  open,
  onOpenChange,
  item,
  categories,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  item: MenuItem | null;
  categories: MenuCategory[];
}) {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const isEdit = !!item;

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [isFeatured, setIsFeatured] = useState(false);
  const [isAvailable, setIsAvailable] = useState(true);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (item) {
      setName(item.name);
      setDescription(item.description || "");
      setPrice(String(item.price));
      setCategoryId(String(item.category_id));
      setIsFeatured(item.is_featured);
      setIsAvailable(item.is_available);
      setImagePreview(item.image_url || "");
    } else {
      setName("");
      setDescription("");
      setPrice("");
      setCategoryId(categories[0]?.id.toString() || "");
      setIsFeatured(false);
      setIsAvailable(true);
      setImagePreview("");
    }
    setImageFile(null);
  }, [item, open, categories]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSave = async () => {
    if (!name || !price || !categoryId) return;
    setSaving(true);
    try {
      let image_url = item?.image_url || null;
      if (imageFile) {
        image_url = await uploadImage(imageFile);
      }

      const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
      const payload = {
        name,
        slug: isEdit ? item.slug : slug,
        description: description || null,
        price: parseFloat(price),
        category_id: parseInt(categoryId),
        is_featured: isFeatured,
        is_available: isAvailable,
        image_url,
      };

      if (isEdit) {
        await updateMenuItem(item.id, payload);
        toast({ title: "Item updated" });
      } else {
        await createMenuItem(payload as any);
        toast({ title: "Item created" });
      }

      queryClient.invalidateQueries({ queryKey: ["admin-items"] });
      queryClient.invalidateQueries({ queryKey: ["featured-items"] });
      onOpenChange(false);
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="font-display">{isEdit ? "Edit Item" : "Add New Item"}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 mt-2">
          <div>
            <Label>Name</Label>
            <Input value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div>
            <Label>Description</Label>
            <Textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label>Price (₹)</Label>
              <Input type="number" value={price} onChange={(e) => setPrice(e.target.value)} />
            </div>
            <div>
              <Label>Category</Label>
              <Select value={categoryId} onValueChange={setCategoryId}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {categories.map((c) => (
                    <SelectItem key={c.id} value={c.id.toString()}>{c.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex gap-6">
            <div className="flex items-center gap-2">
              <Switch checked={isFeatured} onCheckedChange={setIsFeatured} />
              <Label>Featured</Label>
            </div>
            <div className="flex items-center gap-2">
              <Switch checked={isAvailable} onCheckedChange={setIsAvailable} />
              <Label>Available</Label>
            </div>
          </div>
          <div>
            <Label>Image</Label>
            <Input type="file" accept="image/jpeg,image/png,image/webp" onChange={handleFileChange} />
            {imagePreview && (
              <img src={imagePreview} alt="Preview" className="mt-2 rounded-lg max-h-40 object-cover w-full" />
            )}
          </div>
          <Button onClick={handleSave} disabled={saving} className="w-full bg-primary text-primary-foreground">
            {saving ? "Saving..." : isEdit ? "Update Item" : "Create Item"}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export default AdminDashboard;
