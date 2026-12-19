import { App } from "@slack/bolt";

import { config } from "dotenv";

import { VercelReceiver } from "@vercel/slack-bolt";

config();

const receiver = new VercelReceiver();

var randomMessage = Math.floor(Math.random() * 5);
            // ^generates a random number (6 messages in total cuz it counts 0)
            // code lowk taken from the javascript docs
            // generates a random number between 0.0 and 1.0, multiplies by 3, then rounds down

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
    receiver,
    deferInitialization: true,
    // scary ass tokens n shi that are hidden away
});

app.event('member_joined_channel',async ({ event, say, client}) => {
    if (event.channel === process.env.CHANNEL_ID) {

        // use a big if else statement cuz im lowk stupid and only know c++
        if (randomMessage === 0) {
            await say(`<@${event.user}> hello vro... :purple_heart: `) //message 1
            randomMessage = Math.floor(Math.random() * 5);
            // put this statement at the end of each message to reroll for the next person
        } else if (randomMessage === 1) {
            await say(`<@${event.user}> :dumbfounded-soup: :dumbfounded-soup: :dumbfounded-soup: :dumbfounded-soup: :dumbfounded-soup: :dumbfounded-soup: :dumbfounded-soup: :dumbfounded-soup:`) 
            randomMessage = Math.floor(Math.random() * 5);
            //message 2 (just a bunch of :dumbfounded-soup:)
        } else if (randomMessage === 2) {
            await say(`<@${event.user}> ay wasup hello :speaking_head_in_silhouette:`) //message 3
            randomMessage = Math.floor(Math.random() * 5);
        } else if (randomMessage === 3) {
            await say(`<@${event.user}> https://media2.giphy.com/media/TjSPQgowhhJdHgvnwA/giphy.webp?cid=b789dec0z4ozd38hyrokt5eb99ga3y97oxxoacqvedfc92w0&ep=v1_gifs_search&rid=giphy.webp&ct=g`) //message 3
            randomMessage = Math.floor(Math.random() * 5);
        } else if (randomMessage === 4) {
            await say(`<@${event.user}> welcome to splatsdonalds how may i take your order`) //message 3
            randomMessage = Math.floor(Math.random() * 5);
        } else if (randomMessage === 5) {
            await say(`<@${event.user}> hi!!!!!!!! hi!!!!!!!!!! :hii:`) //message 3
            randomMessage = Math.floor(Math.random() * 5);
        }
        // yes i know a list exists and IM NOT USIN IT!!!!!!
    }
});

app.message(`egg splats`, async ({ message, say}) => {
    await say(`splats egg :neocat_floof_explode:`);
});

app.message(`meow`, async ({ message, say}) => {
    await say(`mrrp :neocat_pat:`);
});

app.command('/winston', async ({ command, ack, respond }) => {
  // Acknowledge command request
  await ack();

  await respond(`${command.text} https://hackclub.enterprise.slack.com/files/U081WN0MA56/F0CTY1Y0YJF/unfortunate_event.png`);
});

export default {fetch: receiver.fetch};