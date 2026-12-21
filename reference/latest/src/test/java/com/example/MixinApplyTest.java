package com.example;

import org.junit.jupiter.api.Test;
import org.spongepowered.asm.mixin.MixinEnvironment;

// #region mixin_apply_test
public class MixinApplyTest {
    @Test
    public void testMixinApplication() {
        MixinEnvironment.getCurrentEnvironment().audit();
    }
}
// #endregion mixin_apply_test
