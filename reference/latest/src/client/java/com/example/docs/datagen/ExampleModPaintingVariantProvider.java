package com.example.docs.datagen;

import java.util.Optional;
import java.util.concurrent.CompletableFuture;

import net.minecraft.core.HolderLookup;
import net.minecraft.core.registries.Registries;
import net.minecraft.data.worldgen.BootstrapContext;
import net.minecraft.network.chat.Component;
import net.minecraft.network.chat.TextColor;
import net.minecraft.resources.ResourceKey;
import net.minecraft.world.entity.decoration.painting.PaintingVariant;

import net.fabricmc.fabric.api.datagen.v1.FabricPackOutput;
import net.fabricmc.fabric.api.datagen.v1.provider.FabricDynamicRegistryProvider;

import com.example.docs.ExampleMod;

// region setup
public class ExampleModPaintingVariantProvider extends FabricDynamicRegistryProvider {
	// endregion setup
	// region resource_key
	public static final ResourceKey<PaintingVariant> TINY_POTATO = ResourceKey.create(
			Registries.PAINTING_VARIANT,
			ExampleMod.id("tiny_potato")
	);
	// endregion resource_key
	// region setup
	public ExampleModPaintingVariantProvider(FabricPackOutput output, CompletableFuture<HolderLookup.Provider> registriesFuture) {
		super(output, registriesFuture);
	}

	@Override
	protected void configure(HolderLookup.Provider registries, FabricDynamicRegistryProvider.Entries entries) {
		entries.addAll(registries.lookupOrThrow(Registries.PAINTING_VARIANT));
	}

	public static void bootstrap(BootstrapContext<PaintingVariant> context) {
		// endregion setup
		// region variant
		PaintingVariant variant = new PaintingVariant(
				1,
				1,
				TINY_POTATO.identifier(),
				Optional.of(Component.literal("A Tiny Potato").withColor(TextColor.YELLOW)),
				Optional.of(Component.literal("NotNightSky").withColor(TextColor.GRAY))
		);
		// endregion variant

		// region register
		context.register(TINY_POTATO, variant);
		// endregion register
		// region setup
	}

	@Override
	public String getName() {
		return "Painting Variants Provider";
	}
}
// endregion setup
