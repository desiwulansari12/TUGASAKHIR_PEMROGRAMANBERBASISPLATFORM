

/**
 * Mengelola lahan perkebunan berdasarkan aturan persentase subur dan kondisi cuaca.
 * @param {Array<Array<string>>} landGridInput - Array 2D kondisi lahan ("subur", "kering", "tandus").
 * @param {Object} weatherDataInput - Object literal data cuaca (temperature, humidity, windSpeed).
 */
function runFarmManagement(landGridInput, weatherDataInput) {
    if (!landGridInput || !weatherDataInput) {
        console.error("❌ ERROR: Input lahan atau data cuaca tidak boleh kosong.");
        return;
    }

    // --- 1. Pengecekan Cuaca ---
    const { temperature, humidity, windSpeed } = weatherDataInput;
    const isTempOK = temperature >= 20 && temperature <= 30;
    const isHumidityOK = humidity > 50;
    const isWindOK = windSpeed < 15;
    const isWeatherIdeal = isTempOK && isHumidityOK && isWindOK;

    let totalFertilePlots = 0;
    let plantablePlots = 0;
    
    // Salinan grid untuk modifikasi aturan lahan
    const modifiedGrid = landGridInput.map(row => [...row]); 

    console.log("### 🌳 Proses Penerapan Aturan Lahan (Min. 50% Subur) ###");
    
    // --- 2. Penerapan Aturan Baris (Looping IF) ---
    for (let i = 0; i < modifiedGrid.length; i++) {
        const row = modifiedGrid[i];
        let fertileCount = 0;
        const totalPlots = row.length;

        // Hitung petak subur
        for (const plot of row) {
            if (plot === "subur") {
                fertileCount++;
            }
        }

        const fertilePercentage = totalPlots > 0 ? fertileCount / totalPlots : 0;

        // Aturan a: Jika kurang dari 50% subur, ubah baris menjadi "kering"
        if (fertilePercentage < 0.5) {
            console.log(`Baris ${i + 1}: ${Math.round(fertilePercentage * 100)}% subur. ➡️ Diubah menjadi "kering".`);
            for (let j = 0; j < totalPlots; j++) {
                if (modifiedGrid[i][j] !== "tandus") {
                    modifiedGrid[i][j] = "kering";
                }
            }
        } else {
            console.log(`Baris ${i + 1}: ${Math.round(fertilePercentage * 100)}% subur. ✅ Lolos.`);
        }
    }

    // --- 3. Perhitungan Total Petak Subur dan Petak yang Ditanami ---
    for (const row of modifiedGrid) {
        for (const plot of row) {
            if (plot === "subur") {
                totalFertilePlots++;
                // Aturan b & c: Petak ditanami jika subur DAN cuaca ideal
                if (isWeatherIdeal) {
                    plantablePlots++;
                }
            }
        }
    }

    // --- 4. Output Hasil ---
    console.log("\n--- Hasil Akhir Manajemen ---");

    // Aturan d: Peringatan cuaca
    if (!isWeatherIdeal) {
        console.log("🚨 **PERINGATAN**: Cuaca tidak cocok untuk bercocok tanam.");
        console.log(`   - Suhu (${temperature}°C): ${isTempOK ? 'OK' : 'TIDAK OK (Harus 20-30°C)'}`);
        console.log(`   - Kelembapan (${humidity}%): ${isHumidityOK ? 'OK' : 'TIDAK OK (Harus >50%)'}`);
        console.log(`   - Kecepatan Angin (${windSpeed} km/h): ${isWindOK ? 'OK' : 'TIDAK OK (Harus <15 km/h)'}`);
    } else {
        console.log("✅ **INFO**: Cuaca ideal untuk bercocok tanam.");
    }

    // Aturan e: Output hasil petak
    console.log(`\n**Total petak subur: ${totalFertilePlots}**`);
    console.log(`**Total petak yang ditanami: ${plantablePlots}**`);
    
    console.log("\n--- Kondisi Lahan Akhir ---");
    console.table(modifiedGrid);
}

// =========================================================================
// --- PENGGUNAAN PRAKTIS (Input Langsung) ---
// =========================================================================

// INPUT 1: Lahan
const landGridInput = [
    ["subur", "kering", "subur", "kering", "subur", "subur"],
    ["subur", "kering", "kering", "kering", "subur", "kering"], 
    ["subur", "subur", "subur", "tandus", "subur", "subur"],
];

// INPUT 2: Cuaca (Ideal)
const weatherDataIdeal = {
    temperature: 24, 
    humidity: 75,    
    windSpeed: 8    
};

console.log("=================================================");
console.log("               SIMULASI 1: CUACA IDEAL");
console.log("=================================================");
runFarmManagement(landGridInput, weatherDataIdeal);

// INPUT 3: Cuaca (Non-Ideal)
const weatherDataNonIdeal = {
    temperature: 32, // Suhu terlalu tinggi
    humidity: 65,    
    windSpeed: 10    
};

console.log("\n\n=================================================");
console.log("               SIMULASI 2: CUACA TIDAK IDEAL");
console.log("=================================================");
runFarmManagement(landGridInput, weatherDataNonIdeal);
