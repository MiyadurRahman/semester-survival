package com.semestersurvival.game.shop;

/** The sections inside the campus shop. */
public enum Section {
    FOOD("Food & drinks"),
    STATIONERY("Stationery & books"),
    PHARMACY("Pharmacy"),
    GADGETS("Gadgets & clothes"),
    ACCESSORIES("Caps, glasses & bags");

    private final String label;

    Section(String label) {
        this.label = label;
    }

    public String label() {
        return label;
    }
}
