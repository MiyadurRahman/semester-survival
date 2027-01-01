package com.semestersurvival.game.shop;

/** The four sections inside the campus shop. */
public enum Section {
    FOOD("Food & drinks"),
    STATIONERY("Stationery & books"),
    PHARMACY("Pharmacy"),
    GADGETS("Gadgets & clothes");

    private final String label;

    Section(String label) {
        this.label = label;
    }

    public String label() {
        return label;
    }
}
