
export default async function handler(req, res) {
  const { data } = req.body;

  if (req.method === "POST") {

    const htmlTable = `
      <table border="1">
        <thead>
          <tr>
            <th>codeNname</th>
            <th>phone</th>
            <th>check</th>
          </tr>
        </thead>
        <tbody>
          ${data
            .map(
              (item) => `
            <tr>
              <td>${item.codeNname}</td>
              <td>${item.phone}</td>
              <td></td>
            </tr>`
            )
            .join("")}
        </tbody>
      </table>
    `;

    return res.status(200).json({
      result:htmlTable,
    });
  }
}
