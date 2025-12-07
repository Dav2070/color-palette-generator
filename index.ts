import {
	themeFromSourceColor,
	TonalPalette,
	argbFromHex,
	hexFromArgb,
	rgbaFromArgb
} from "@material/material-color-utilities"

/*
let theme = themeFromSourceColor(argbFromHex("#BFAE48"), [
	{
		name: "secondary",
		value: argbFromHex("#ba1a20"),
		blend: true
	}
])
*/

/*
let primaryPalette = TonalPalette.fromInt(argbFromHex("#E47C15"))
let secondaryPalette = TonalPalette.fromInt(argbFromHex("#24335a"))
let tertiaryPalette = TonalPalette.fromInt(argbFromHex("#728fab"))
//let neutralPalette = theme.palettes.neutral
let neutralPalette = TonalPalette.fromInt(argbFromHex("#fafafb"))
let neutralVariantPalette = theme.palettes.neutralVariant
let errorPalette = theme.palettes.error
*/

// let theme = themeFromSourceColor(argbFromHex("#BFAE48"))

let primaryPalette = TonalPalette.fromInt(argbFromHex("#0c3a60"))
printPrimaryContainerColor(primaryPalette)
printOnPrimaryContainerColor(primaryPalette)

/*
let primaryPalette2 = theme.palettes.primary
printPrimaryContainerColor(primaryPalette2)
printOnPrimaryContainerColor(primaryPalette2)
*/

printColorPaletteCSS(
	primaryPalette,
	"primary",
	[10, 20, 25, 30, 35, 40, 50, 60, 70, 80, 85, 90, 95, 98, 99]
)

function printPrimaryContainerColor(palette: TonalPalette) {
	let argb = palette.tone(90)
	let hex = hexFromArgb(argb)

	console.log("primary container:")
	console.log(hex)
}

function printOnPrimaryContainerColor(palette: TonalPalette) {
	let argb = palette.tone(10)
	let hex = hexFromArgb(argb)

	console.log("on primary container:")
	console.log(hex)
}

function printColorPalette(
	palette: TonalPalette,
	name: string,
	values: number[]
) {
	let obj = {}

	for (let value of values) {
		let argb = palette.tone(value)

		obj[`${name}${value}`] = {
			...rgbaFromArgb(argb),
			hex: hexFromArgb(argb)
		}
	}

	console.table(obj)
}

function printColorPaletteCSS(
	palette: TonalPalette,
	name: string,
	values: number[]
) {
	let result = ""

	for (let value of values) {
		let argb = palette.tone(value)
		let rgba = rgbaFromArgb(argb)
		let hex = hexFromArgb(argb)

		result += `--dav-color-palette-${name}${value}-rgb: ${rgba.r}, ${rgba.g}, ${rgba.b}; /* ${hex} */\n`
	}

	console.log(result)
}
