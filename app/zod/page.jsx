'use client'

import * as z from "zod"

export default function Page() {
    let userRule = z.object(
        
    )

    let user = "Abdullah"

    let result = userRule.safeParse(siswa)
    
    if (hasil.succes) {
        console.log(result.data)
    }
    else (
        console.log(result.error.issues)
    )
}