-->claudinary ,express-upload ,multer

-->Make sure to include type:module

-->correct file name extensions   i.e .js .ts etc


-->🔥 Real backend example
❌ Without Promise.all (slow)
const user = await User.findById(id);
const orders = await Order.find({ userId: id });
const payments = await Payment.find({ userId: id });

👉 Runs one after another (sequential)

✅ With Promise.all (fast)
const [user, orders, payments] = await Promise.all([
    User.findById(id),
    Order.find({ userId: id }),
    Payment.find({ userId: id })
]);

👉 Runs all queries together (parallel)

⚡ Performance gain
Sequential → takes sum of all times
Parallel → takes max of all times


-->process.exit(code);
code = 0 → normal/success exit
code ≠ 0 → error/failure exit


-->[Inngest](https://www.inngest.com?utm_source=chatgpt.com) is a developer tool used to build **background jobs, workflows, and event-driven functions** in apps.

It is mostly used with Node.js/Next.js backends.

### What Inngest is used for

* Running background tasks
* Handling async workflows
* Scheduling jobs
* Event-driven architecture
* Retrying failed tasks automatically

### Example use cases

* Send welcome email after signup
* Generate PDF after payment
* Process uploaded images/videos
* Run cron jobs
* Notify users after some delay
* Multi-step workflows

### Why developers use it

Instead of writing:

* queues manually
* retry logic
* cron infrastructure
* job workers

Inngest handles those things for you.

-->