import { Inngest } from "inngest";
import Attendance from "../models/Attendance.js";
import Employee from "../models/Employee.js";

// Create a client to send and receive events
export const inngest = new Inngest({ id: "EMS" });

//Auto  Check-out for Employees
/*
const autoCheckout = inngest.createFunction(
    { id: "auto-check-out" }, { event: "employee/check-out" },
    async ({ event, step }) => {
        const { employeeId, attendanceId } = event.data;

        //Wait for 9 hours
        await step.sleepUntil("wait-for-the-9-hours", new Date(new Date().getTime() + 9 * 60 * 60 * 1000));


        //get attendance data
        let attendance = await Attendance.findById(attendanceId);

        if (!attendance?.checkOut) {

            //get Employee Data
            const employee = await Employee.findById(employeeId);

            //send reminder email
            
        }

        //check if attendance is already checked out
        if (attendance.checkOut) {
            return;
        }
    },
);

*/

// Create an empty array where we'll export future Inngest functions
export const functions = [];