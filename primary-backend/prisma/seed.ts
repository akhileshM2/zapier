import { prismaClient } from "../src/db"

async function main() {
    await prismaClient.availableTrigger.create({
        data: {
            id: "webhook",
            name: "Webhook",
            image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVQtyw3YP4pW8owoHsGyCI2o8POL2m7Hf9NA&s"
        }
    })

    await prismaClient.availableAction.create({
        data: {
            id: "email",
            name: "Email",
            image: "https://png.pngtree.com/png-vector/20190508/ourmid/pngtree-email-vector-icon-png-image_1027071.jpg"
        }
    })

    await prismaClient.availableAction.create({
        data: {
            id: "sol",
            name: "Solana",
            image: "https://upload.wikimedia.org/wikipedia/en/b/b9/Solana_logo.png"
        }
    })
}

main()