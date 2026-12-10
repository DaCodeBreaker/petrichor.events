import { API, POST } from "$lib"
import { fail } from "@sveltejs/kit"
import type { PageServerLoad } from "./$types"
import type { Actions } from "./$types"

export const load: PageServerLoad  = async ({url, cookies}) => {
    const id = url.searchParams.get("id")
    
    // get event_info
    let result = await POST(API.get_event, {
        "id": id,
        "password": process.env.pass
    }, undefined)

    const res = await result.json()

    const accesstoken = cookies.get("session_id")
    return {
        "id" : id,
        "event": res,
        "accessToken": (accesstoken == undefined) ? null : accesstoken
    }
}


export const actions = {
    "pay": async ( {request,cookies} ) => {
        // call apply event Paid here
        // check for transactionId. and CAcode is taken only if verified
        console.log("registering");
        const data = await request.formData();
        let CACode = data.get("CACode")
        if (CACode == ""){
            CACode = "null"
        }
        let coupon_code = data.get("coupon_code")
        if (coupon_code == ""){
            coupon_code = "null"
        }
        const rawTransactionID = data.get("transactionID")
        const transactionID = typeof rawTransactionID === "string"
            ? rawTransactionID.replace(/\s/g, "")
            : rawTransactionID
        if (typeof transactionID !== "string" || !/^\d{12}$/.test(transactionID)) {
            return fail(400, {
                success: false,
                err: "Transaction ID must contain exactly 12 digits."
            })
        }
        const participants:string[] = JSON.parse(data.get('participants')) // since only 1 member registers at a time
        const eventId = data.get("eventId")
        const accessToken = cookies.get('session_id') ?? "a"
        
        
        const response = await POST(
            API.events_apply_paid,
            {
                "transactionID": transactionID,
                "participants": participants,
                "eventId": eventId,
                CACode:CACode,
                coupon: coupon_code
            },
            accessToken
        )
            .then((res) => res.json())
            .then((res) => {
                if (res.status == 200){
                    if (res.success){
                        // handle
                        return res
                    }else{
                        return fail(400,{...res,"err":res.message})
                    }
                }else{
                    return fail(400,{...res,"err":res.message})
                }
            })
            .catch((err) => {
                console.log(err.toString());
                return fail(400,{
                    "success":false,
                    "err":"Unable to resolve the response. Please re-try after sometime",
                })
            });
        return response
    },
    "payfree": async ( {request,cookies} ) => {
        // call apply event Paid here
        // check for transactionId. and CAcode is taken only if verified
        console.log("registering");
        const data = await request.formData();
        let CACode = data.get("CACode")
        if (CACode == ""){
            CACode = "null"
        }
        const transactionID = data.get("transactionID")
        const participants:string[] = JSON.parse(data.get('participants')) // since only 1 member registers at a time
        const eventId = data.get("eventId")
        const accessToken = cookies.get('session_id') ?? "a"
        
        const response = await POST(
            API.events_apply_free,
            {
                "transactionID": transactionID,
                "participants": participants,
                "eventId": eventId,
                CACode:CACode,
            },
            accessToken
        )
            .then((res) => res.json())
            .then((res) => {
                if (res.status == 200){
                    if (res.success){
                        // handle
                        return res
                    }else{
                        return fail(400,{...res,"err":res.message})
                    }
                }else{
                    return fail(400,{...res,"err":res.message})
                }
            })
            .catch((err) => {
                console.log(err.toString());
                return fail(400,{
                    "success":false,
                    "err":"Unable to resolve the response. Please re-try after sometime",
                })
            });
        return response
    },
    "verify": async ( {request,cookies} ) => {
        // call apply event Paid here
        // check for transactionId. and CAcode is taken only if verified
        console.log("verifying");
        const data = await request.formData();
        // console.log(data)
        const response = await POST(
            API.verifyCA,
            {
                "CACode": data.get("CACode")
            },
            undefined
        )
            .then((res) => res.json())
            .then((res) => {
                if (res.status == 200){
                    if (res.verified){
                        // handle
                        return res
                    }else{
                        return fail(400,{...res,"err":res.message})
                    }
                }else{
                    return fail(400,{...res,"err":res.message})
                }
            })
            .catch((err) => {
                console.log(err.toString());
                return fail(400,{
                    "success":false,
                    "err":"Unable to resolve the response. Please re-try after sometime",
                })
            });
        return response
    },
    "verify_coupon_code": async ({request, cookies}) => {
        const data = await request.formData();
        const coupon_code = data.get('coupon_code');
        const coupons = process.env.coupons?.split(',');
        if(coupons?.includes(coupon_code)){
            return {verified: true}
        } else{
            return fail(400,{status: false,"err":"Invalid Coupon Code."})
        }
    }
} satisfies Actions;
