import React, { useState } from "react";
import Papa from "papaparse";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "react-toastify";

const generateRandomName = () => {
  const firstNames = [
    "Telescope",
    "Whisper",
    "Envelope",
    "Glacier",
    "Bumblebee",
    "Radiator",
    "Sculpture",
    "Jigsaw",
    "Cinnamon",
    "Velvet",
    "Galaxy",
    "Compass",
    "Apricot",
    "Chimney",
    "Carousel",
    "Sapphire",
    "Echo",
    "Pastry",
    "Horizon",
    "Marigold",
    "Cobblestone",
    "Serendipity",
    "Fountain",
    "Hammock",
    "Dragonfly",
    "Zephyr",
    "Pomegranate",
    "Silhouette",
    "Quicksand",
    "Labyrinth",
  ];
  const lastNames = [
    "Mushroom",
    "Twilight",
    "Notebook",
    "Parachute",
    "Croissant",
    "Harmonica",
    "Vineyard",
    "Firefly",
    "Pebble",
    "Kaleidoscope",
    "Waterfall",
    "Oxygen",
    "Mandarin",
    "Sandal",
    "Volcano",
    "Turquoise",
    "Acorn",
    "Gazebo",
    "Seagull",
    "Marmalade",
    "Coral",
    "Asteroid",
    "Meadow",
    "Spatula",
    "Penguin",
    "Willow",
    "Obsidian",
    "Hemisphere",
    "Bungalow",
    "Embroidery",
  ];
  return `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`;
};

const generateRandomEmail = (name: string) => {
  const domains = ["digital.twin"];
  const randomNum = Math.floor(Math.random() * 1000);
  return `${name.toLowerCase().replace(" ", ".")}${randomNum}@${domains[Math.floor(Math.random() * domains.length)]}`;
};

const generateRandomPassword = () => {
  const length = 12;
  const charset =
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";
  return Array.from(
    { length },
    () => charset[Math.floor(Math.random() * charset.length)],
  ).join("");
};

const CreateUserModal = ({
  onUsersCreated,
}: {
  onUsersCreated: () => void;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    numberOfUsers: "1",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const usersToCreate = parseInt(formData.numberOfUsers);
      const usersData = [];

      if (usersToCreate === 1) {
        usersData.push({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          role: "DEMO",
        });
      } else {
        for (let i = 0; i < usersToCreate; i++) {
          const randomName = generateRandomName();
          usersData.push({
            name: randomName,
            email: generateRandomEmail(randomName),
            password: generateRandomPassword(),
            role: "DEMO",
          });
        }
      }

      const response = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(usersData),
      });

      if (response.ok) {
        const csvString = Papa.unparse(usersData, {
          header: true,
          quotes: true,
          delimiter: ",",
        });

        const blob = new Blob([csvString], { type: "text/csv;charset=utf-8" });
        const link = document.createElement("a");
        const url = URL.createObjectURL(blob);
        link.href = url;
        link.download = "users.csv";
        link.style.display = "none";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
      }

      if (!response.ok) {
        throw new Error(`Failed to create users. Status: ${response.status}`);
      }
      await response.json();

      toast.success(
        `Successfully created ${usersToCreate} user${usersToCreate > 1 ? "s" : ""}`,
      );
      onUsersCreated();
      setIsOpen(false);
      setFormData({
        name: "",
        email: "",
        password: "",
        numberOfUsers: "1",
      });
    } catch (error) {
      toast.error("Error creating users");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button className="bg-blue-600 hover:bg-blue-700">Create User</Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Create New User(s)</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid w-full gap-1.5">
            <Label htmlFor="numberOfUsers">Number of Users to Create</Label>
            <Input
              id="numberOfUsers"
              type="number"
              min="1"
              max="999"
              value={formData.numberOfUsers}
              onChange={(e) =>
                setFormData({ ...formData, numberOfUsers: e.target.value })
              }
            />
          </div>

          {formData.numberOfUsers === "1" && (
            <>
              <div className="grid w-full gap-1.5">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
              </div>

              <div className="grid w-full gap-1.5">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                />
              </div>

              <div className="grid w-full gap-1.5">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  required
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                />
              </div>
            </>
          )}

          <div className="flex justify-end space-x-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setIsOpen(false)}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Creating..." : "Create"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default CreateUserModal;
