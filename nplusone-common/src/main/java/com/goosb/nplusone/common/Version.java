package com.goosb.nplusone.common;

public enum Version {
    ZERO_ONE_ZERO_BETA_ONE("0.1.0-beta.1"),
    ZERO_ONE_ZERO_BETA_TWO("0.1.0-beta.2"),
    ZERO_ONE_ZERO_BETA_FOUR("0.1.0-beta.4"),
    ZERO_ONE_ZERO("0.1.0"),
    ;

    public static final Version CURRENT = ZERO_ONE_ZERO;

    private final String value;

    Version(String value) {
        this.value = value;
    }

    public String getValue() {
        return value;
    }
}
