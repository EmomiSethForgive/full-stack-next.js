export async function fetching() {
    try {
        const response = await fetch ('https://la-taverne.ducompagnon.fr/api/images')
        if (!response.ok){
            throw new Error("Erreur lors du fetching");         
        }
        const data = await response.json()
        return data;
        
    } catch (error) {
        console.error('error fetching images', error)
    } 
}