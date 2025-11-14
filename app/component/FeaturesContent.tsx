export const FeaturesContent = () => {
  return (
    <div className='text-white mt-48 max-w-3/4'>
        <h1 className='text-5xl font-bold mb-6'>Features</h1>
        <table>
          <colgroup>
            <col width={120}/>
            <col width={200}/>
            <col width={180}/>
            <col />
          </colgroup>
          <thead>
            <tr>
              <th>Feature</th>
              <th>Description</th>
              <th>Status</th>
              <th>Remarks</th>
            </tr>
          </thead>
          <tbody className="text-center">
            <tr>
              <td>Feature 1</td>
              <td>This is the first feature.</td>
              <td>Completed</td>
              <td>All tests passed.</td>
            </tr>
            <tr>
              <td>Feature 2</td>
              <td>This is the second feature.</td>
              <td>In Progress</td>
              <td>Expected to complete next week.</td>
            </tr>
            <tr>
              <td>Feature 3</td>
              <td>This is the third feature.</td>
              <td>Planned</td>
              <td>Design phase ongoing.</td>
            </tr>   
          </tbody>
        </table>
    </div>
    );
};