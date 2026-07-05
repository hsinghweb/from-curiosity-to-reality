
class DataLoader {
    static async fetchJSON(path) {
        try {
            const response = await fetch(path);
            return await response.json();
        } catch (error) {
            console.error(`Error loading ${path}:`, error);
            return null;
        }
    }

    static async fetchMarkdown(path) {
        try {
            const response = await fetch(path);
            const text = await response.text();
            return text;
        } catch (error) {
            console.error(`Error loading ${path}:`, error);
            return null;
        }
    }
}
