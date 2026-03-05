export default async function handler(req, res) {

  const { number, message } = req.query;

  if (!number || !message) {
    return res.status(400).json({
      error: "number and message required"
    });
  }

  const apiKey = "xELrAxk7XxleEzODb49aEaA9nAHF7xt9kW4KuPGqCmaw5OkJvudTqZfRgpEN";

  const url = `https://www.fast2sms.com/dev/bulkV2?authorization=${apiKey}&route=q&message=${message}&numbers=${number}`;

  const response = await fetch(url);

  const data = await response.json();

  res.status(200).json(data);
}
