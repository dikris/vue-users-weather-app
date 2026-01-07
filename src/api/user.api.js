export async function fetchUsers() {
    try {
        const res = await fetch('https://randomuser.me/api/?results=10')

        if (!res.ok) {
            throw new Error('Failed to fetch users')
        }

        const data = await res.json()

        return data.results.map((user) => ({
            id: user.login.uuid,
            name: `${user.name.first} ${user.name.last}`,
            gender: user.gender,
            email: user.email,
            city: user.location.city,
            country: user.location.country,
            latitude: Number(user.location.coordinates.latitude),
            longitude: Number(user.location.coordinates.longitude),
            avatar: user.picture.large
        }))
    } catch (error) {
        console.error(error)
        throw error
    }
}
