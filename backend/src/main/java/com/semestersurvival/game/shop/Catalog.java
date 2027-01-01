package com.semestersurvival.game.shop;

import static com.semestersurvival.game.shop.Section.ACCESSORIES;
import static com.semestersurvival.game.shop.Section.FOOD;
import static com.semestersurvival.game.shop.Section.GADGETS;
import static com.semestersurvival.game.shop.Section.PHARMACY;
import static com.semestersurvival.game.shop.Section.STATIONERY;

import java.util.List;

/** Everything the shop can ever sell. The shop puts a few of these on its shelves at a time. */
public final class Catalog {

    public static final List<Item> ALL = List.of(
            // Food & drinks: energy back, and some take stress away
            new Consumable("SINGARA", "Singara", "Hot, crispy and cheap. +5 energy", FOOD, 10, "Eat").energy(5),
            new Consumable("BANANA", "Banana", "Quick and healthy. +4 energy, +2 health", FOOD, 10, "Eat").energy(4).health(2),
            new Consumable("CHA", "Cup of cha", "Milk tea with lots of sugar. +3 energy, -4 stress", FOOD, 15, "Drink")
                    .energy(3).stress(-4),
            new Consumable("BISCUITS", "Biscuit pack", "For a long study night. +6 energy", FOOD, 20, "Eat").energy(6),
            new Consumable("CHOCOLATE", "Chocolate bar", "A sweet break. -10 stress", FOOD, 60, "Eat").stress(-10),
            new Consumable("ENERGY_DRINK", "Energy drink", "Wakes you up, but makes you jumpy. +20 energy, +6 stress",
                    FOOD, 80, "Drink").energy(20).stress(6),
            new Consumable("KHICHURI", "Plate of khichuri", "A full, warm meal. +25 energy, -5 stress", FOOD, 120, "Eat")
                    .energy(25).stress(-5),

            // Stationery & books: tools that help you learn more
            new Tool("NOTEBOOK", "Good notebook", "Neat notes help you learn. +5% learning, always", STATIONERY, 80)
                    .study(1.05),
            new Tool("HIGHLIGHTERS", "Highlighter set", "The important parts stand out. +5% learning, always",
                    STATIONERY, 150).study(1.05),
            new Tool("GUIDE_BOOK", "Guide book", "Solved examples for every chapter. +8% learning, always",
                    STATIONERY, 350).study(1.08),
            new Tool("STUDY_LAMP", "Study lamp", "Bright light for late nights. +15% learning at night", STATIONERY, 450)
                    .nightStudy(1.15),
            new Tool("CALCULATOR", "Scientific calculator", "Sums without worry. +5% learning, 5% less stress",
                    STATIONERY, 600).study(1.05).stressGain(0.95),
            new Consumable("QUESTION_BANK", "Old question bank", "Knowing what comes in the exam calms you. -8 stress",
                    STATIONERY, 100, "Read").stress(-8),

            // Pharmacy: health back, smaller and cheaper than the doctor
            new Consumable("ORS", "ORS packet", "For a hot day. +5 health, +5 energy", PHARMACY, 15, "Drink")
                    .health(5).energy(5),
            new Consumable("PARACETAMOL", "Paracetamol", "For a headache or a fever. +8 health", PHARMACY, 20, "Take")
                    .health(8),
            new Consumable("BALM", "Pain balm", "For a stiff neck after studying. +3 health, -6 stress", PHARMACY, 40,
                    "Use").health(3).stress(-6),
            new Consumable("VITAMIN_C", "Vitamin C", "Keeps colds away. +12 health", PHARMACY, 60, "Take").health(12),
            new Consumable("MULTIVITAMIN", "Multivitamin", "A whole week of vitamins. +20 health", PHARMACY, 150, "Take")
                    .health(20),

            // Gadgets & clothes: calm tools, and shirts and pants that change your colours
            new Tool("HEADPHONES", "Headphones", "Music keeps you calm. 15% less stress, always", GADGETS, 900)
                    .stressGain(0.85),
            new Tool("DESK_FAN", "Desk fan", "A cool room, a calm mind. 10% less stress, always", GADGETS, 700)
                    .stressGain(0.90),
            shirt("CRIMSON", "Crimson", "#e11d48"),
            shirt("ROYAL_BLUE", "Royal Blue", "#2563eb"),
            shirt("EMERALD", "Emerald", "#10b981"),
            shirt("AMBER", "Amber", "#f59e0b"),
            shirt("VIOLET", "Violet", "#8b5cf6"),
            shirt("SLATE", "Slate", "#475569"),
            pants("BLACK", "Black", "#1f2937"),
            pants("JEANS", "Blue jeans", "#1e3a8a"),
            pants("KHAKI", "Khaki", "#a8926a"),
            pants("GREY", "Grey", "#6b7280"),

            // Caps, glasses & bags: only for the look
            new Clothing("CAP_RED", "Red cricket cap", "For the sun, and for style", ACCESSORIES, 250, Slot.HEAD, "#dc2626"),
            new Clothing("CAP_BLUE", "Blue cricket cap", "For the sun, and for style", ACCESSORIES, 250, Slot.HEAD, "#2563eb"),
            new Clothing("BUCKET_HAT", "Bucket hat", "A soft hat with a brim all round", ACCESSORIES, 300, Slot.HEAD,
                    "#65a30d"),
            new Clothing("GLASSES", "Glasses", "Round frames for a smart look", ACCESSORIES, 400, Slot.FACE, "#1f2937"),
            new Clothing("SUNGLASSES", "Sunglasses", "Dark and cool", ACCESSORIES, 350, Slot.FACE, "#111827"),
            new Clothing("GAMCHHA", "Gamchha", "The red and white check towel, worn round the neck", ACCESSORIES, 150,
                    Slot.NECK, "#dc2626"),
            new Clothing("SCARF", "Winter scarf", "Warm, for foggy December mornings", ACCESSORIES, 280, Slot.NECK,
                    "#7c3aed"),
            new Clothing("BACKPACK", "Backpack", "A school bag on your back", ACCESSORIES, 700, Slot.BACK, "#b45309"));

    private Catalog() {
    }

    /** @throws IllegalArgumentException if there is no such item */
    public static Item find(String id) {
        return ALL.stream()
                .filter(item -> item.getId().equals(id))
                .findFirst()
                .orElseThrow(() -> new IllegalArgumentException("The shop has no item called " + id));
    }

    public static List<Item> in(Section section) {
        return ALL.stream().filter(item -> item.getSection() == section).toList();
    }

    private static Clothing shirt(String id, String colourName, String colour) {
        return new Clothing("SHIRT_" + id, colourName + " shirt", "A new look on campus", GADGETS, 350, Slot.SHIRT,
                colour);
    }

    private static Clothing pants(String id, String colourName, String colour) {
        return new Clothing("PANTS_" + id, colourName + " pants", "Comfortable for long classes", GADGETS, 400, Slot.PANTS,
                colour);
    }
}
